import { NextRequest, NextResponse } from "next/server";
import {
  getRoleFromPath,
  getValidSubdomain,
  isHostedFrontendHostname,
} from "./utils/subdomain";
import { getRuntimeConfig } from "./libs/config";

const PUBLIC_FILE = /\.(.*)$/;
const API_PATH = "/v1/api";
const SOCKET_PATH = "/socket.io";

export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  const host = req.headers.get("host") ?? url.host;

  if (isHostedFrontendHostname(host)) {
    if (
      url.pathname === SOCKET_PATH ||
      url.pathname === `${SOCKET_PATH}/`
    ) {
      const backend = new URL(
        process.env.SERVER_BACKEND_URL || getRuntimeConfig().backendWsUrl,
      );
      backend.pathname = `${SOCKET_PATH}/`;
      backend.search = url.search;
      return NextResponse.rewrite(backend);
    }
    if (url.pathname === API_PATH || url.pathname.startsWith(`${API_PATH}/`)) {
      const backend = new URL(
        process.env.SERVER_BACKEND_URL || getRuntimeConfig().backendUrl,
      );
      backend.pathname =
        backend.pathname.replace(/\/$/, "") +
        url.pathname.slice(API_PATH.length);
      backend.search = url.search;
      return NextResponse.rewrite(backend);
    }
    if (getRoleFromPath(url.pathname)) return NextResponse.next();
  }

  if (PUBLIC_FILE.test(url.pathname) || url.pathname.includes("_next")) {
    return NextResponse.next();
  }

  const subdomain = getValidSubdomain(host);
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
