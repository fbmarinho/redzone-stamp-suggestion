import "server-only";

import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";

const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 8;

export type AdminSession = {
  isAdmin?: boolean;
};

function getAdminSecrets() {
  const adminPassword = process.env.ADMIN_PASSWORD;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;

  if (!adminPassword || Buffer.byteLength(adminPassword) < 32) {
    throw new Error("ADMIN_PASSWORD must be configured with at least 32 bytes.");
  }

  if (!sessionSecret || sessionSecret.length < 32) {
    throw new Error(
      "ADMIN_SESSION_SECRET must be configured with at least 32 characters.",
    );
  }

  return { adminPassword, sessionSecret };
}

export function verifyAdminPassword(submittedPassword: string): boolean {
  const { adminPassword } = getAdminSecrets();
  const submittedHash = createHash("sha256").update(submittedPassword).digest();
  const expectedHash = createHash("sha256").update(adminPassword).digest();

  return timingSafeEqual(submittedHash, expectedHash);
}

export async function getAdminSession() {
  const { sessionSecret } = getAdminSecrets();
  const cookieStore = await cookies();

  return getIronSession<AdminSession>(cookieStore, {
    cookieName: "redzone_admin_session",
    password: sessionSecret,
    ttl: ADMIN_SESSION_TTL_SECONDS,
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: ADMIN_SESSION_TTL_SECONDS,
    },
  });
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const session = await getAdminSession();
  return session.isAdmin === true;
}
