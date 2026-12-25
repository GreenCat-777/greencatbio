import { createHash, createHmac, randomBytes } from "crypto"
import { safeEqual } from "@/lib/admin-auth"

// The login page has to do about a second of work before the server will look at a password.
// The server hands out a signed challenge, the browser searches for a number that solves it.
export const CAPTCHA_BITS = 16
const MAX_AGE_MS = 10 * 60 * 1000

// Solved challenges, so one can't be reused. Kept in memory, like the login attempts.
const used = new Map<string, number>()

function sign(body: string) {
  const key = process.env.SUPABASE_SERVICE_ROLE
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE is not set")
  return createHmac("sha256", key).update(`admin-captcha:${body}`).digest("hex")
}

export function createChallenge() {
  const body = `${Date.now()}.${randomBytes(16).toString("hex")}`
  return `${body}.${sign(body)}`
}

export function checkCaptcha(challenge: unknown, solution: unknown) {
  if (typeof challenge !== "string" || !Number.isSafeInteger(solution)) return false
  const parts = challenge.split(".")
  if (parts.length !== 3) return false
  const [time, random, signature] = parts
  if (!safeEqual(signature, sign(`${time}.${random}`))) return false

  const now = Date.now()
  if (now - Number(time) > MAX_AGE_MS) return false
  for (const [key, expires] of used) if (expires < now) used.delete(key)
  if (used.has(challenge)) return false

  const hash = createHash("sha256").update(`${challenge}:${solution}`).digest()
  if (hash.readUInt32BE(0) >>> (32 - CAPTCHA_BITS) !== 0) return false
  used.set(challenge, Number(time) + MAX_AGE_MS)
  return true
}
