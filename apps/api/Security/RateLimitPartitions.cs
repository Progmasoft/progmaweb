// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

using System.Net;
using System.Net.Sockets;

namespace Progmasoft.Progmaweb.Api.Security;

/// <summary>Derives rate-limiter partition keys from client IP addresses.</summary>
/// <remarks>
/// IPv4 clients are partitioned by full address; IPv6 clients are partitioned by their <c>/64</c> prefix so a single
/// host cannot bypass limits by rotating interface identifiers within its subnet.
/// </remarks>
internal static class RateLimitPartitions
{
    /// <summary>Byte length of an IPv6 address.</summary>
    private const int Ipv6ByteLength = 16;

    /// <summary>Number of leading bytes preserved for an IPv6 <c>/64</c> prefix.</summary>
    private const int Ipv6PrefixByteLength = 8;

    /// <summary>Returns the partition key for <paramref name="address"/>.</summary>
    /// <param name="address">Client IP address, or <see langword="null"/> when unavailable.</param>
    public static string ForClient(IPAddress? address)
    {
        if (address is null)
        {
            return "unknown";
        }

        if (address.IsIPv4MappedToIPv6)
        {
            return address.MapToIPv4().ToString();
        }

        if (address.AddressFamily == AddressFamily.InterNetworkV6)
        {
            Span<byte> bytes = stackalloc byte[Ipv6ByteLength];
            address.TryWriteBytes(bytes, out _);
            bytes[Ipv6PrefixByteLength..].Clear();
            return $"{new IPAddress(bytes)}/64";
        }

        return address.ToString();
    }
}
