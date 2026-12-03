import { headers } from "next/headers";

function normalizeBaseUrl(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function isLocalHost(host: string): boolean {
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

/**
 * Resolves the live site origin at request time for dynamic SEO endpoints
 * (sitemap.xml, robots.txt), avoiding a build-time hardcoded localhost URL.
 */
export async function getDynamicSiteUrl(): Promise<string> {
  const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const nonLocalEnvUrl =
    envSiteUrl && !envSiteUrl.includes("localhost") && !envSiteUrl.includes("127.0.0.1")
      ? normalizeBaseUrl(envSiteUrl)
      : undefined;

  const vercelUrl =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || process.env.VERCEL_URL?.trim();

  try {
    const requestHeaders = await headers();
    const forwardedHost = requestHeaders.get("x-forwarded-host")?.split(",")[0]?.trim();
    const host = forwardedHost || requestHeaders.get("host")?.split(",")[0]?.trim();

    if (host) {
      const protoHeader = requestHeaders.get("x-forwarded-proto")?.split(",")[0]?.trim();
      const proto = protoHeader || (isLocalHost(host) ? "http" : "https");

      if (!isLocalHost(host)) {
        return `${proto}://${host}`;
      }
      if (nonLocalEnvUrl) {
        return nonLocalEnvUrl;
      }
      if (vercelUrl) {
        return normalizeBaseUrl(vercelUrl);
      }
      return `${proto}://${host}`;
    }
  } catch {
    // Fallback when invoked outside a request context
  }

  if (nonLocalEnvUrl) return nonLocalEnvUrl;
  if (vercelUrl) return normalizeBaseUrl(vercelUrl);
  if (envSiteUrl) return normalizeBaseUrl(envSiteUrl);
  return "http://localhost:3000";
}

