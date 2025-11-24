import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

const secret = process.env.NEXTAUTH_SECRET;

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret });
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/signin") || pathname.startsWith("/signup")) {
    if (token) {
      return NextResponse.redirect(new URL("/", req.url));
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin") || pathname.startsWith("/user") || pathname.startsWith("/post/new") || pathname.startsWith("/profile")) {
    if (!token) return NextResponse.redirect(new URL("/signin", req.url));

    if (pathname.startsWith("/admin") && token.role !== "ADMIN")
      return NextResponse.redirect(new URL("/", req.url));
    if (pathname.startsWith("/user") && token.role !== "USER")
      return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/user/:path*", "/signin", "/signup", "/post/new", "/profile"],
};
