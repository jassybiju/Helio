import { NextRequest, NextResponse } from "next/server";
import { getValidSubdomain } from "./utils/subdomain";

const PUBLIC_FILE = /\.(.*)$/;

export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();

  if (PUBLIC_FILE.test(url.pathname) || url.pathname.includes("_next")) {
    return NextResponse.next();
  }

  const subdomain = getValidSubdomain(req.headers.get("host") ?? url.host);
  if (subdomain !== "" && subdomain !== "doctor" && subdomain !== "admin") {
    return new NextResponse("Not found", { status: 404 });
  }

  const role = subdomain || "patient";
  url.pathname = `/${role}${url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/:path*"],
};
