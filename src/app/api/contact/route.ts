import { contactSchema, fieldErrors } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_BYTES = 20_000;

/**
 * Per-instance limit. It slows down simple abuse. For a hard limit across every
 * server instance, add a rate limiting rule for /api/contact in Cloudflare.
 */
const attempts = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  if (attempts.size > 5000) attempts.clear();
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const fail = (status: number, error: string, extra = {}) => Response.json({ ok: false, error, ...extra }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return fail(403, "This form can only be sent from the website.");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return fail(415, "Unsupported format.");

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return fail(413, "That message is too long.");

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error("Not an object");
  } catch {
    return fail(400, "That message could not be read.");
  }

  // Hidden field that people never see. Bots that fill it in are told it worked.
  if (body.website) return Response.json({ ok: true });

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return fail(422, "Check the highlighted fields.", { fields: fieldErrors(parsed.error) });

  const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return fail(429, "Too many messages in a short time. Please try again in 10 minutes.");

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.error("Contact form: set RESEND_API_KEY and CONTACT_TO_EMAIL");
    return fail(503, "The form isn't available right now. Please reach me on LinkedIn instead.");
  }

  const { name, email, topic, message } = parsed.data;
  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `${topic}: ${name}`,
        text: `From: ${name} <${email}>\nAbout: ${topic}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!sent.ok) throw new Error(`Resend responded ${sent.status}`);
  } catch (error) {
    console.error("Contact form:", error);
    return fail(502, "Your message wasn't sent. Please try again, or reach me on LinkedIn.");
  }
  return Response.json({ ok: true });
}
