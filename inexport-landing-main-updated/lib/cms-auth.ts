import { createHmac, timingSafeEqual } from "node:crypto"

export const CMS_COOKIE_NAME = "inexport_cms"
const SESSION_AGE_SECONDS = 60 * 60 * 12

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left)
  const b = Buffer.from(right)
  return a.length === b.length && timingSafeEqual(a, b)
}

function sign(value: string) {
  const secret = process.env.CMS_SESSION_SECRET
  if (!secret) return ""
  return createHmac("sha256", secret).update(value).digest("base64url")
}

export function isCmsAuthConfigured() {
  return Boolean(process.env.CMS_ADMIN_PASSWORD && process.env.CMS_SESSION_SECRET)
}

export function isValidCmsPassword(password: string) {
  const expected = process.env.CMS_ADMIN_PASSWORD
  return Boolean(expected && safeEqual(password, expected))
}

export function createCmsSession() {
  const issuedAt = Math.floor(Date.now() / 1000).toString()
  return `${issuedAt}.${sign(issuedAt)}`
}

export function verifyCmsSession(token?: string) {
  if (!token || !isCmsAuthConfigured()) return false
  const [issuedAt, signature] = token.split(".")
  if (!issuedAt || !signature || !safeEqual(signature, sign(issuedAt))) return false
  const age = Math.floor(Date.now() / 1000) - Number(issuedAt)
  return Number.isFinite(age) && age >= 0 && age <= SESSION_AGE_SECONDS
}

export const cmsCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_AGE_SECONDS,
}
