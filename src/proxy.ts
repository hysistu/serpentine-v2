import { NextResponse, type NextRequest } from "next/server";

const locales = ["sq", "en"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const matched = locales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (!matched) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/sq" : `/sq${pathname}`;
    return NextResponse.redirect(url);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", matched);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|api/).*)"],
};
