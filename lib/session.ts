import jwt, { JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";

const SECRET = process.env.JWT_SECRET || "7d89134c12d3b12bd100760a91ae8b95";

export interface SessionUser {
  id: number;
  name: string;
  email: string;
  role?: string;
  image?: string;
}

export async function createSession(user: SessionUser) {
  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, image: user.image },
    SECRET,
    { expiresIn: "7d" }
  );
  const cookieStore = await cookies();
  cookieStore.set("session", token, { httpOnly: true, path: "/" });
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

export async function getSessionUser(): Promise<JwtPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) return null;
  try {
    return jwt.verify(token, SECRET) as JwtPayload;
  } catch {
    return null;
  }
}

export async function verifySession() {
  const user = await getSessionUser();
  return user ? { user } : null;
}
