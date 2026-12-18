import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const POSTHOG_INGEST_HOST = "https://eu.i.posthog.com";
const POSTHOG_ASSETS_HOST = "https://eu-assets.i.posthog.com";

const FORWARDED_REQUEST_HEADERS = [
  "content-type",
  "accept",
  "user-agent",
  "origin",
  "referer",
];

const DROPPED_RESPONSE_HEADERS = [
  "content-encoding",
  "content-length",
  "transfer-encoding",
  "connection",
];

async function proxyToPostHog(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
): Promise<NextResponse> {
  if (req.method === "OPTIONS") {
    return new NextResponse(null, {
      status: 204,
      headers: {
        "Allow": "GET, POST, HEAD, OPTIONS",
        "Cache-Control": "no-store",
      },
    });
  }

  const { path } = await context.params;
  const subPath = path.join("/");
  const isStaticAsset = subPath.startsWith("static/");
  const targetOrigin = isStaticAsset ? POSTHOG_ASSETS_HOST : POSTHOG_INGEST_HOST;
  const trailingSlash = req.nextUrl.pathname.endsWith("/") && !subPath.endsWith("/") ? "/" : "";

  const targetUrl = new URL(`${targetOrigin}/${subPath}${trailingSlash}`);
  req.nextUrl.searchParams.forEach((value, key) => {
    targetUrl.searchParams.append(key, value);
  });

  const headers = new Headers();
  for (const name of FORWARDED_REQUEST_HEADERS) {
    const value = req.headers.get(name);
    if (value) headers.set(name, value);
  }

  const clientIp =
    req.headers.get("cf-connecting-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (clientIp) {
    headers.set("x-forwarded-for", clientIp);
  }

  const body =
    req.method === "GET" || req.method === "HEAD" ? undefined : await req.arrayBuffer();

  const upstream = await fetch(targetUrl.toString(), {
    method: req.method,
    headers,
    body,
    redirect: "manual",
  });

  const responseHeaders = new Headers(upstream.headers);
  for (const name of DROPPED_RESPONSE_HEADERS) {
    responseHeaders.delete(name);
  }
  if (!isStaticAsset) {
    responseHeaders.set("Cache-Control", "no-store");
  }

  return new NextResponse(req.method === "HEAD" ? null : upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
}

export const GET = proxyToPostHog;
export const POST = proxyToPostHog;
export const HEAD = proxyToPostHog;
export const OPTIONS = proxyToPostHog;
