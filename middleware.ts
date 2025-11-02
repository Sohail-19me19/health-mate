import { NextResponse } from "next/server";
import { auth } from "./src/libs";
import { Role } from "@prisma/client";

const PublicPaths = new Set(["/sign-in", "/sign-up"]);
const PrivatePaths = new Set(["/dashbord"]);

export const middleware = auth((request) => {
  const isAuthenticated = !!request.auth?.user?.email;
  const role = request.auth?.user?.role;

  const pathname = request.nextUrl.pathname;

  if (!isAuthenticated && PrivatePaths.has(pathname)) {
    return NextResponse.redirect(new URL("./sign-in", request.nextUrl));
  }
  if (isAuthenticated && PublicPaths.has(pathname)) {
    return NextResponse.redirect(new URL("/", request.nextUrl));
  }
  if (isAuthenticated && PrivatePaths.has(pathname) && role !== Role.ADMIN) {
    return NextResponse.redirect(new URL("/", request.nextUrl));
  }
  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images/*).*)"],
};
