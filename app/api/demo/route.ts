// Receives demo requests from <DemoForm/> and forwards them to Formspree
// (DEMO_WEBHOOK_URL). Keeping this server-side hides the endpoint from bots
// scraping the page and lets us filter junk before it uses up Formspree quota.

const MAX_BODY_BYTES = 2_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Best-effort limiter. On serverless hosts each instance has its own memory,
// so this stops casual hammering, not a determined attacker. Pair it with
// Formspree's own spam protection (see notes).
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser callers; the other checks still apply
  try {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** 0803 123 4567 or +234 803 123 4567 -> 2348031234567, so the lead can be tapped open in WhatsApp. */
function waDigits(phone: string) {
  const d = phone.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("0")) return "234" + d.slice(1);
  return d;
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ ok: false }, { status: 403 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return Response.json({ ok: false }, { status: 429 });

  const raw = await req.text().catch(() => "");
  if (!raw || raw.length > MAX_BODY_BYTES) return Response.json({ ok: false }, { status: 400 });
  let d: Record<string, unknown> | null = null;
  try { d = JSON.parse(raw); } catch { /* handled below */ }

  const clean = (k: string, max = 200) => String(d?.[k] ?? "").replace(/\s+/g, " ").trim().slice(0, max);
  const lead = {
    name: clean("name", 100),
    school: clean("school", 150),
    students: clean("students", 7),
    phone: clean("phone", 25),
  };
  const phoneDigits = lead.phone.replace(/\D/g, "");
  if (!lead.name || !lead.school || phoneDigits.length < 10 || phoneDigits.length > 15) {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Honeypot caught by the server too (for bots that skip the client code).
  if (clean("website")) return Response.json({ ok: true });

  const url = process.env.DEMO_WEBHOOK_URL;
  if (!url) return Response.json({ ok: false }, { status: 503 });

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...lead,
      whatsapp_link: `https://wa.me/${waDigits(lead.phone)}`,
      page: clean("page", 60),
      _subject: `Demo request: ${lead.school}${lead.students ? ` (${lead.students} students)` : ""}`,
    }),
    signal: AbortSignal.timeout(10_000),
  }).catch((err) => { console.error("Formspree request failed:", err); return null; });

  if (res?.ok) return Response.json({ ok: true });

  if (res) console.error("Formspree rejected submission:", res.status, await res.text().catch(() => ""));
  const status = res?.status === 429 ? 429 : res && res.status >= 400 && res.status < 500 ? 400 : 502;
  return Response.json({ ok: false }, { status });
}
