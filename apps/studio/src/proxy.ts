
import { NextResponse, type NextRequest } from "next/server";

/**
 * Allowed upload MIME types for /api/footage.
 */
const UPLOAD_MIME = new Set([
  "video/mp4",
  "video/quicktime",
  "video/webm",
  "video/x-matroska",
  "video/x-m4v",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/octet-stream",
]);

/**
 * Local hostnames accepted automatically.
 */
const LOCAL_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "[::1]",
]);

/**
 * Checks whether the request host is an approved Studio hostname.
 *
 * Additional hostnames must be explicitly configured through
 * YS_STUDIO_HOSTS, separated by commas.
 */
function knownHost(host: string): boolean {
  let hostname: string;

  try {
    hostname = new URL(`http://${host}`).hostname.toLowerCase();
  } catch {
    return false;
  }

  if (LOCAL_HOSTS.has(hostname)) {
    return true;
  }

  const allowedHosts = (process.env.YS_STUDIO_HOSTS ?? "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  return allowedHosts.includes(hostname);
}

/**
 * Studio request security proxy.
 */
export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase();

  // Reject requests from unapproved hostnames.
  if (!knownHost(host)) {
    return NextResponse.json(
      { error: "Yalnız Stüdyo'nun kendi adresinden" },
      { status: 403 }
    );
  }

  // Only apply API-specific checks to API routes.
  if (!req.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  // Read-only and preflight requests.
  if (
    req.method === "GET" ||
    req.method === "HEAD" ||
    req.method === "OPTIONS"
  ) {
    return NextResponse.next();
  }

  const site = req.headers.get("sec-fetch-site");
  const origin = req.headers.get("origin");

  let sameOrigin =
    site === null ||
    site === "same-origin" ||
    site === "none";

  // Verify that the browser Origin matches the request host.
  if (origin) {
    try {
      sameOrigin &&= new URL(origin).host.toLowerCase() === host;
    } catch {
      sameOrigin = false;
    }
  }

  if (!sameOrigin) {
    return NextResponse.json(
      { error: "Yalnız Stüdyo sayfasından" },
      { status: 403 }
    );
  }

  const contentType = req.headers.get("content-type") ?? "";
  const mimeType = contentType.split(";")[0]?.trim() ?? "";

  // Allow approved video and image uploads.
  if (
    req.nextUrl.pathname === "/api/footage" &&
    UPLOAD_MIME.has(mimeType)
  ) {
    return NextResponse.next();
  }

  // Other write requests must use JSON.
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return NextResponse.json(
      { error: "JSON gerekli" },
      { status: 415 }
    );
  }

  return NextResponse.next();
}

/**
 * Apply the proxy to application routes while excluding static assets.
 */
export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
