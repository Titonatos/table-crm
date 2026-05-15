const BASE = "https://app.tablecrm.com/api/v1";

function ensureTrailingSlash(p: string[]) {
  if (p.length === 1) return `${p[0]}/`;
  return p.join("/");
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const url = new URL(_req.url);
  const query = url.searchParams.toString();
  const target = `${BASE}/${ensureTrailingSlash(path)}${query ? `?${query}` : ""}`;

  const res = await fetch(target, { redirect: "follow" });
  const data = await res.json();
  return Response.json(data, { status: res.status });
}

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const url = new URL(_req.url);
  const query = url.searchParams.toString();
  const target = `${BASE}/${ensureTrailingSlash(path)}${query ? `?${query}` : ""}`;
  const body = await _req.json();

  const res = await fetch(target, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return Response.json(data, { status: res.status });
}
