import { deliverEnquiry } from "@/lib/enquiryDelivery";
import { projectBySlug } from "@/lib/utils";
import { contactSchema, fieldErrorsFromZod } from "@/lib/validations";
import type { ContactFieldErrors } from "@/types";

const WINDOW_MS = 60 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json(
      { ok: false, message: "Refresh the page and try again." },
      { status: 403 },
    );
  }

  if (isRateLimited(clientIp(request))) {
    return Response.json(
      {
        ok: false,
        message: "Too many messages from this network. Please try again later.",
      },
      { status: 429 },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return Response.json(
      { ok: false, message: "Send the form as JSON." },
      { status: 415 },
    );
  }

  const raw = await request.text();
  if (raw.length > 20_000) {
    return Response.json(
      { ok: false, message: "That message is too large." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json(
      { ok: false, message: "The form could not be read." },
      { status: 400 },
    );
  }

  if (
    body &&
    typeof body === "object" &&
    "website" in body &&
    typeof body.website === "string" &&
    body.website.length > 0
  ) {
    return Response.json({ ok: true, emailSent: true, whatsappSent: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = fieldErrorsFromZod(parsed.error) as ContactFieldErrors;
    return Response.json(
      {
        ok: false,
        message: "Please check the highlighted fields.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const elapsed = Date.now() - parsed.data.formStartedAt;
  if (!Number.isFinite(elapsed) || elapsed < 800 || elapsed > 12 * 60 * 60 * 1000) {
    return Response.json(
      { ok: false, message: "Please wait a moment and send the form again." },
      { status: 400 },
    );
  }

  if (parsed.data.interest && !projectBySlug(parsed.data.interest)) {
    return Response.json(
      { ok: false, message: "Please check the highlighted fields." },
      { status: 400 },
    );
  }

  try {
    const results = await deliverEnquiry(parsed.data);
    return Response.json({
      ok: true,
      emailSent: results.emailSent,
      whatsappSent: results.whatsappSent,
      telegramSent: results.telegramSent,
    });
  } catch (error) {
    const code = error instanceof Error ? error.message : "";
    if (code === "EMAIL_NOT_CONFIGURED") {
      return Response.json(
        {
          ok: false,
          message:
            "Email delivery is not set up. Add GMAIL_APP_PASSWORD or RESEND_API_KEY in .env.local.",
        },
        { status: 503 },
      );
    }
    return Response.json(
      {
        ok: false,
        message: "The enquiry could not be delivered. Please try again in a moment.",
      },
      { status: 502 },
    );
  }
}
