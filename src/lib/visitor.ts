import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";

const VOTER_COOKIE_NAME = "redzone-voter";
const VOTER_TOKEN_PATTERN = /^[A-Za-z0-9_-]{43}$/;
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function getCurrentVoterKey(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(VOTER_COOKIE_NAME)?.value;

  if (!token || !VOTER_TOKEN_PATTERN.test(token)) {
    return null;
  }

  return hashToken(token);
}

export async function getOrCreateVoterKey(): Promise<string> {
  const cookieStore = await cookies();
  let token = cookieStore.get(VOTER_COOKIE_NAME)?.value;

  if (!token || !VOTER_TOKEN_PATTERN.test(token)) {
    token = randomBytes(32).toString("base64url");
    cookieStore.set(VOTER_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: COOKIE_MAX_AGE,
    });
  }

  return hashToken(token);
}
