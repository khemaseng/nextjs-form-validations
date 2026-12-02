import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  console.log("=> Proxy will render here <=");

  const refreshToken = request.cookies.get("refresh_ishop_token");
  console.log(`=> Refresh in Proxy : ${refreshToken?.value} <=`);

  if (!refreshToken?.value && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}
// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ["/about/:path*", "/dashboard/:path*"],
};