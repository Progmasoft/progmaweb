// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

using System.Net;
using System.Net.Http.Json;
using Progmasoft.Progmaweb.Api.Security;

namespace Progmasoft.Progmaweb.Api.Tests;

public sealed class RateLimitPartitionTests
{
    [Fact]
    public void ForClientHandlesNullIpv4Ipv4MappedAndIpv6Prefixes()
    {
        Assert.Equal("unknown", RateLimitPartitions.ForClient(null));

        Assert.Equal("192.0.2.10", RateLimitPartitions.ForClient(IPAddress.Parse("192.0.2.10")));
        Assert.Equal("192.0.2.11", RateLimitPartitions.ForClient(IPAddress.Parse("192.0.2.11")));

        // IPv4-mapped IPv6 addresses must be unmapped so distinct IPv4 hosts do not share ::/64.
        Assert.Equal("192.0.2.10", RateLimitPartitions.ForClient(IPAddress.Parse("192.0.2.10").MapToIPv6()));
        Assert.Equal("198.51.100.20", RateLimitPartitions.ForClient(IPAddress.Parse("198.51.100.20").MapToIPv6()));

        // IPv6 addresses in the same /64 collapse to one prefix partition (including with scope IDs).
        Assert.Equal("2001:db8:abcd:12::/64", RateLimitPartitions.ForClient(IPAddress.Parse("2001:db8:abcd:12::1")));
        Assert.Equal("2001:db8:abcd:12::/64", RateLimitPartitions.ForClient(IPAddress.Parse("2001:db8:abcd:12:ffff:ffff:ffff:ffff")));
        var scopedOne = new IPAddress([0xfe, 0x80, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], scopeid: 3);
        var scopedTwo = new IPAddress([0xfe, 0x80, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2], scopeid: 9);
        Assert.Equal("fe80::/64", RateLimitPartitions.ForClient(scopedOne));
        Assert.Equal("fe80::/64", RateLimitPartitions.ForClient(scopedTwo));

        // Different /64 subnets remain independent partitions.
        Assert.Equal("2001:db8:abcd:13::/64", RateLimitPartitions.ForClient(IPAddress.Parse("2001:db8:abcd:13::1")));
    }

    [Fact]
    public async Task AccountAuthRateLimiterSharesQuotaAcrossAddressesInSameIpv6Slash64()
    {
        await using var factory = new AccountApiFactory();
        using var client = factory.CreateClient();

        for (var i = 1; i <= 12; i++)
        {
            using var request = new HttpRequestMessage(HttpMethod.Post, "/api/v1/accounts/login")
            {
                Content = JsonContent.Create(new { accountName = "nobody", password = "wrong-password" }),
            };
            request.Headers.Add("X-Forwarded-For", $"2001:db8:42:1::{i:x}");
            using var response = await client.SendAsync(request, TestContext.Current.CancellationToken);
            Assert.NotEqual(HttpStatusCode.TooManyRequests, response.StatusCode);
        }

        // A 13th request from another host identifier in the same /64 must be rejected with 429.
        using (var blocked = new HttpRequestMessage(HttpMethod.Post, "/api/v1/accounts/login")
        {
            Content = JsonContent.Create(new { accountName = "nobody", password = "wrong-password" }),
        })
        {
            blocked.Headers.Add("X-Forwarded-For", "2001:db8:42:1:dead:beef::99");
            using var blockedResponse = await client.SendAsync(blocked, TestContext.Current.CancellationToken);
            Assert.Equal(HttpStatusCode.TooManyRequests, blockedResponse.StatusCode);
        }

        // A request from a different /64 subnet is not affected.
        using (var otherSubnet = new HttpRequestMessage(HttpMethod.Post, "/api/v1/accounts/login")
        {
            Content = JsonContent.Create(new { accountName = "nobody", password = "wrong-password" }),
        })
        {
            otherSubnet.Headers.Add("X-Forwarded-For", "2001:db8:42:2::1");
            using var otherResponse = await client.SendAsync(otherSubnet, TestContext.Current.CancellationToken);
            Assert.NotEqual(HttpStatusCode.TooManyRequests, otherResponse.StatusCode);
        }
    }
}
