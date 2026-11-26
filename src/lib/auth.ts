import crypto from "node:crypto";
import { cookies, headers } from "next/headers";

export type SessionRole = "CUSTOMER" | "STAFF" | "ADMIN";

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  role: SessionRole;
  exp: number;
}

const SESSION_COOKIE = "sv_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const globalForSecret = globalThis as unknown as { __svFallbackSecret?: string };

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (secret && secret.length >= 16) return secret;
  if (!globalForSecret.__svFallbackSecret) {
    if (process.env.NODE_ENV === "production") {
      console.warn(
        "[Sarwajan VaidyaCare] AUTH_SECRET is not set; using ephemeral runtime secret. Set AUTH_SECRET in Vercel environment variables for persistent sessions."
      );
    }
    globalForSecret.__svFallbackSecret = crypto.randomBytes(32).toString("hex");
  }
  return globalForSecret.__svFallbackSecret;
}

export function signSessionToken(payload: Omit<SessionPayload, "exp">): string {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, providedSig] = token.split(".");
  if (!encoded || !providedSig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");

  const providedBuf = Buffer.from(providedSig);
  const expectedBuf = Buffer.from(expectedSig);
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as SessionPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getCurrentSession(): Promise<SessionPayload | null> {
  if (process.env.GITHUB_PAGES === "true") return null;
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE)?.value;
  return verifySessionToken(raw);
}

async function isHttpsRequest(): Promise<boolean> {
  if (process.env.VERCEL === "1") return true;
  const h = await headers();
  return h.get("x-forwarded-proto") === "https";
}

export async function setSessionCookie(payload: Omit<SessionPayload, "exp">): Promise<void> {
  const token = signSessionToken(payload);
  const cookieStore = await cookies();
  const secure = await isHttpsRequest();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  const secure = await isHttpsRequest();
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 0,
  });
}

