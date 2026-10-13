import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);

async function isValid(token: string | undefined) {
  if (!token) return false;
  try {
    await jwtVerify(token, JWT_SECRET, { algorithms: ["HS256"] });
    return true;
  } catch {
    return false;
  }
}

export async function middleware(req: NextRequest) {
  const valid = await isValid(req.cookies.get("token")?.value);

  if (req.nextUrl.pathname === "/" && valid) {
    return NextResponse.redirect(new URL("/panel", req.url));
  }

  if (req.nextUrl.pathname.startsWith("/panel") && !valid) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/panel/:path*"],
};
