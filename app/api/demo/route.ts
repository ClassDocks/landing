export async function POST(req: Request) {
  const d = await req.json().catch(() => null);
  const clean = (k: string) => String(d?.[k] ?? "").trim().slice(0, 200);
  const lead = { name: clean("name"), school: clean("school"), students: clean("students"), phone: clean("phone") };
  if (!lead.name || !lead.school || !lead.phone) return Response.json({ ok: false }, { status: 400 });

  const url = process.env.DEMO_WEBHOOK_URL;
  if (!url) return Response.json({ ok: false }, { status: 503 });
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(lead),
  }).catch(() => null);
  return Response.json({ ok: !!res?.ok }, { status: res?.ok ? 200 : 502 });
}
