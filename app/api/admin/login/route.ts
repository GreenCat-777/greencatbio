import { NextResponse } from "next/server";
import { CAPTCHA_BITS, checkCaptcha, createChallenge } from "@/lib/admin-captcha";
import { SESSION_SECONDS, createAdminSession, safeEqual } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

// In-memory attempt tracker — resets on server restart
// For production persistence, use Redis or Supabase
const attempts = new Map<string, { count: number; lockedUntil: number }>();
const MAX_ATTEMPTS = 4;
const LOCK_DURATION_MS = 15 * 60 * 1000; // 15 minutes

function getClientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

// A fresh captcha challenge for the login page.
export async function GET() {
  return NextResponse.json(
    { challenge: createChallenge(), bits: CAPTCHA_BITS },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const now = Date.now();

  const record = attempts.get(ip) || { count: 0, lockedUntil: 0 };

  // Check if locked out
  if (record.lockedUntil > now) {
    const remainingMins = Math.ceil((record.lockedUntil - now) / 60000);
    return NextResponse.json(
      { error: `Too many attempts. Try again in ${remainingMins} minute(s).`, locked: true },
      { status: 429 }
    );
  }

  // Reset count if lock expired
  if (record.lockedUntil > 0 && record.lockedUntil <= now) {
    record.count = 0;
    record.lockedUntil = 0;
  }

  const { password, challenge, solution } = await req.json().catch(() => ({}));

  // A failed or expired captcha doesn't use up a password attempt. The page just gets a new one.
  if (!checkCaptcha(challenge, solution)) {
    return NextResponse.json({ error: "The check expired. Try again.", captcha: true }, { status: 400 });
  }

  // Check password
  const secret = process.env.ADMIN_SECRET;
  if (!secret || typeof password !== "string" || !safeEqual(password, secret)) {
    record.count += 1;
    const remaining = MAX_ATTEMPTS - record.count;

    if (record.count >= MAX_ATTEMPTS) {
      record.lockedUntil = now + LOCK_DURATION_MS;
      attempts.set(ip, record);
      return NextResponse.json(
        { error: "Too many failed attempts. Locked for 15 minutes.", locked: true },
        { status: 429 }
      );
    }

    attempts.set(ip, record);
    return NextResponse.json(
      { error: `Wrong password. ${remaining} attempt(s) remaining.`, remaining },
      { status: 401 }
    );
  }

  // Success — reset attempts
  attempts.delete(ip);

  const res = NextResponse.json({ ok: true });
  res.cookies.set("admin_session", createAdminSession()!, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_SECONDS,
    path: "/",
  });
  return res;
}
