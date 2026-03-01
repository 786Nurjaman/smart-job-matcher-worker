import * as geoip from 'geoip-lite';

/**
 * Get country code from IP address using GeoIP lookup.
 * Returns 2-letter ISO country code (e.g. 'US') or null for localhost/private/invalid IPs.
 */
export function getCountryFromIp(ip: string | undefined | null): string | null {
  if (!ip || typeof ip !== 'string' || ip.trim() === '') {
    return null;
  }
  // Handle x-forwarded-for (first IP is client when behind proxy)
  const clientIp = ip.split(',')[0].trim();
  try {
    const lookup = geoip.lookup(clientIp);
    return lookup?.country ?? null;
  } catch {
    return null;
  }
}
