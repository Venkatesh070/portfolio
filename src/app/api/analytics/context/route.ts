import { NextResponse } from "next/server";

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return (
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    ""
  );
}

function isLocalIp(ip: string) {
  return !ip || ip === "::1" || ip === "127.0.0.1" || ip === "::ffff:127.0.0.1";
}

async function publicIp() {
  try {
    const response = await fetch("https://api.ipify.org?format=json", { cache: "no-store" });
    const data = (await response.json().catch(() => null)) as { ip?: string } | null;
    return data?.ip?.trim() || "";
  } catch {
    return "";
  }
}

export async function GET(request: Request) {
  let ip = clientIp(request);
  if (isLocalIp(ip)) {
    ip = (await publicIp()) || ip;
  }

  return NextResponse.json(
    { ip: ip || null },
    { headers: { "Cache-Control": "no-store" } },
  );
}
