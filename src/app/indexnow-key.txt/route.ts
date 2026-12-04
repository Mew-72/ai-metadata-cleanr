export function GET() {
  const key = process.env.INDEXNOW_KEY;
  const environment = process.env.VERCEL_ENV;
  const headers = {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex",
  };

  if (!key || (environment && environment !== "production")) {
    return new Response(null, { status: 404, headers });
  }
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    return new Response("Invalid IndexNow configuration", { status: 503, headers });
  }
  return new Response(key, { headers });
}
