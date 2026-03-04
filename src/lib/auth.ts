import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";

import { prisma } from "./prisma";

const SESSION_COOKIE = "kurokana_session";
const SESSION_TTL_HOURS = 72;

export async function createUser(params: {
  email: string;
  username: string;
  password: string;
}) {
  const hashed = await bcrypt.hash(params.password, 10);

  const user = await prisma.user.create({
    data: {
      email: params.email.toLowerCase(),
      username: params.username,
      password: hashed,
    },
  });

  await createSession(user.id);
  return user;
}

export async function verifyUser(params: {
  email: string;
  password: string;
}) {
  const user = await prisma.user.findUnique({
    where: { email: params.email.toLowerCase() },
  });
  if (!user) return null;

  const ok = await bcrypt.compare(params.password, user.password);
  if (!ok) return null;

  await createSession(user.id);
  return user;
}

export async function createSession(userId: number) {
  const token = randomUUID();
  const now = new Date();
  const expiresAt = new Date(
    now.getTime() + SESSION_TTL_HOURS * 60 * 60 * 1000,
  );

  await prisma.session.create({
    data: {
      token,
      userId,
      expiresAt,
    },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { token },
    include: {
      user: true,
    },
  });

  if (!session || session.expiresAt < new Date()) {
    if (session) {
      await prisma.session.delete({ where: { id: session.id } });
    }
    cookieStore.delete(SESSION_COOKIE);
    return null;
  }

  return session.user;
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("UNAUTHENTICATED");
  }
  return user;
}

export async function signOut() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    await prisma.session.deleteMany({ where: { token } });
  }
  cookieStore.delete(SESSION_COOKIE);
}

