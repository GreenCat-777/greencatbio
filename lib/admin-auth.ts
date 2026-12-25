import { createHash, createHmac, timingSafeEqual } from "crypto"

export const SESSION_SECONDS = 60 * 60 * 24 * 30 // 30 days

export function safeEqual(a: string, b: string) {
  const hash = (s: string) => createHash("sha256").update(s).digest()
  return timingSafeEqual(hash(a), hash(b))
}

// Signs with both secrets, so changing the admin password logs every device out.
function sign(expires: string) {
  const { ADMIN_SECRET, SUPABASE_SERVICE_ROLE } = process.env
  if (!ADMIN_SECRET || !SUPABASE_SERVICE_ROLE) return null
  return createHmac("sha256", `${SUPABASE_SERVICE_ROLE}:${ADMIN_SECRET}`).update(`admin-session:${expires}`).digest("hex")
}

// The cookie holds a signed expiry date, never the password itself.
export function createAdminSession() {
  const expires = String(Date.now() + SESSION_SECONDS * 1000)
  const signature = sign(expires)
  return signature && `${expires}.${signature}`
}

export function isAdmin(req: Request) {
  const cookie = (req.headers.get("cookie") || "").match(/(?:^|;\s*)admin_session=(\d+)\.([0-9a-f]{64})(?:;|$)/)
  if (!cookie || Number(cookie[1]) < Date.now()) return false
  const signature = sign(cookie[1])
  return !!signature && safeEqual(cookie[2], signature)
}
