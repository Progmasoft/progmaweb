// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.Google;
using Microsoft.AspNetCore.HttpOverrides;
using Progmasoft.Progmaweb.Api.Accounts;
using Progmasoft.Progmaweb.Api.Git;
using Progmasoft.OAuth;
using Progmasoft.Progmaweb.Api.Security;

// `accounts ...` provisions a reserved account with the configuration of the service instead of running the service
// itself; its arguments are not configuration.
bool accountCommand = args is ["accounts", ..];
WebApplicationBuilder builder = WebApplication.CreateBuilder(accountCommand ? [] : args);

builder.Services.Configure<AccountSessionOptions>(builder.Configuration.GetSection(AccountSessionOptions.SectionName));
builder.Services.AddSingleton(TimeProvider.System);
AccountStoreKind accountStore = builder.Services.AddAccountStore(
    builder.Configuration,
    builder.Environment.IsProduction());
builder.Services.AddSingleton<AccountService>();
builder.Services.AddSingleton<SessionService>();
// Progmasoft OAuth, the OAuth 2.1 and OpenID Connect provider on its own host; see OAuth/OAuthRegistration.cs.
builder.Services.AddProgmasoftOAuth(builder.Configuration, accountStore, builder.Environment.IsProduction());
builder.Services.AddAuthorization();
AuthenticationBuilder authentication = builder.Services
    .AddAuthentication()
    .AddCookie(AccountEndpoints.ExternalCookieScheme, options =>
    {
        options.Cookie.Name = "__Host-ProgmasoftExternal";
        options.Cookie.HttpOnly = true;
        options.Cookie.IsEssential = true;
        options.Cookie.SameSite = SameSiteMode.Lax;
        options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
        options.ExpireTimeSpan = TimeSpan.FromMinutes(10);
    });

// The Google scheme exists only when its client is configured. Registered with empty credentials, its option
// validation fails inside the authentication middleware and every request, not only Google sign-in, ends in 500.
// Without the scheme the service runs normally and the Google start endpoint answers that sign-in is unavailable.
string? googleClientId = builder.Configuration["Authentication:Google:ClientId"];
string? googleClientSecret = builder.Configuration["Authentication:Google:ClientSecret"];
if (!string.IsNullOrWhiteSpace(googleClientId) && !string.IsNullOrWhiteSpace(googleClientSecret))
{
    authentication.AddGoogle(GoogleDefaults.AuthenticationScheme, options =>
    {
        options.ClientId = googleClientId;
        options.ClientSecret = googleClientSecret;
        options.CallbackPath = "/api/v1/accounts/oauth/google/callback";
        options.SignInScheme = AccountEndpoints.ExternalCookieScheme;
        options.SaveTokens = false;
        // A callback that cannot finish (the visitor declined on Google, or the state cookie is missing or
        // expired) would otherwise end in an unhandled 500. The cause is logged, and the sign-in page explains
        // a failed Google sign-in.
        options.Events.OnRemoteFailure = context => GoogleSignInFailure.HandleAsync(
            context,
            context.HttpContext.RequestServices.GetRequiredService<ILoggerFactory>()
                .CreateLogger(typeof(GoogleSignInFailure)));
    });
}
builder.Services.AddProblemDetails();
// progmasoft.com is served as if .com required HSTS: the API answers with the same preload header as Nginx, so a
// proxied response never carries two different policies.
builder.Services.AddHsts(options =>
{
    options.MaxAge = TimeSpan.FromDays(730);
    options.IncludeSubDomains = true;
    options.Preload = true;
});
builder.Services.AddHealthChecks();
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    // The OAuth endpoints and the developer portal: generous for real clients, a ceiling for scripted abuse.
    options.AddPolicy("oauth", context =>
    {
        string partition = RateLimitPartitions.ForClient(context.Connection.RemoteIpAddress);
        return RateLimitPartition.GetSlidingWindowLimiter(partition, _ => new SlidingWindowRateLimiterOptions
        {
            AutoReplenishment = true,
            PermitLimit = 60,
            QueueLimit = 0,
            SegmentsPerWindow = 6,
            Window = TimeSpan.FromMinutes(1)
        });
    });
    // git.progmasoft.com: every page is a few runs of Git; the limit keeps a crawler from starving the host.
    options.AddPolicy("git", context =>
    {
        string partition = RateLimitPartitions.ForClient(context.Connection.RemoteIpAddress);
        return RateLimitPartition.GetSlidingWindowLimiter(partition, _ => new SlidingWindowRateLimiterOptions
        {
            AutoReplenishment = true,
            PermitLimit = 600,
            QueueLimit = 0,
            SegmentsPerWindow = 6,
            Window = TimeSpan.FromMinutes(1)
        });
    });
    options.AddPolicy("account-auth", context =>
    {
        string partition = RateLimitPartitions.ForClient(context.Connection.RemoteIpAddress);
        return RateLimitPartition.GetSlidingWindowLimiter(partition, _ => new SlidingWindowRateLimiterOptions
        {
            AutoReplenishment = true,
            PermitLimit = 12,
            QueueLimit = 0,
            SegmentsPerWindow = 6,
            Window = TimeSpan.FromMinutes(3)
        });
    });
});

builder.Services.Configure<ForwardedHeadersOptions>(ForwardedHeadersPolicy.Configure);
builder.Services.Configure<GitOptions>(builder.Configuration.GetSection(GitOptions.Section));
builder.Services.AddSingleton<GitCatalog>();
builder.Services.AddSingleton<GitReader>();
builder.Services.Configure<PolicyNoticeOptions>(builder.Configuration.GetSection(PolicyNoticeOptions.Section));
builder.Services.AddSingleton<IPolicyNoticeSender, SmtpPolicyNoticeSender>();

builder.WebHost.ConfigureKestrel(options => options.Limits.MaxRequestBodySize = 16 * 1024);

WebApplication app = builder.Build();

if (accountCommand)
{
    Environment.ExitCode = await AccountCommand.RunAsync(
        app.Services, args[1..], new ConsolePasswordInput(), Console.Out, Console.Error, CancellationToken.None);
    return;
}

if (accountStore is AccountStoreKind.Memory)
{
    AccountStoreRegistration.WarnThatAccountsAreInMemory(app.Logger);
}

app.UseForwardedHeaders();
if (!app.Environment.IsDevelopment())
{
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseMiddleware<SecurityHeadersMiddleware>();
// Before authentication, where OpenIddict answers its own endpoints: OAuth only on its host, and nothing else there.
app.UseMiddleware<OAuthHostFilter>();
// The mirrors of git.progmasoft.com only there and on loopback, where Next.js renders their pages.
app.UseMiddleware<GitHostFilter>();
// Single-page applications call the token endpoints from the browser; see OAuth/Api/OAuthCors.cs.
app.UseMiddleware<Progmasoft.OAuth.Api.OAuthCors>();
app.UseAuthentication();
app.UseAuthorization();
app.UseRateLimiter();
app.UseExceptionHandler();

app.MapHealthChecks("/health");
app.MapGet("/api/v1/status", () => Results.Ok(new
{
    service = "progmaweb-account",
    status = "online",
    version = "1.0.0"
}));
app.MapAccountEndpoints();
app.MapProgmasoftOAuth();
app.MapGitEndpoints();

await app.RunAsync();

/// <summary>Entry point of the Progmaweb account API.</summary>
/// <remarks>
/// The top-level statements configure the services, the request pipeline and the routes. The class is declared so
/// that the integration tests can start the application in memory.
/// </remarks>
public partial class Program;
