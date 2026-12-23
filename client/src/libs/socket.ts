import { io, Socket } from "socket.io-client";
import { getRuntimeConfig } from "./config";
import { isHostedFrontendHostname } from "../utils/subdomain";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (socket) {
    return socket;
  }

  const isBrowser = typeof window !== "undefined";
  const useSameOrigin =
    isBrowser && isHostedFrontendHostname(window.location.hostname);
  const url = useSameOrigin
    ? window.location.origin
    : getRuntimeConfig().backendWsUrl;
  socket = io(url, {
    autoConnect: isBrowser,
    // Next.js removes the trailing slash before running the hosted proxy.
    addTrailingSlash: !useSameOrigin,
    withCredentials: true,
    reconnection: true,
  });

  socket.on("connect_error", (error) => {
    console.error("Socket connection error:", error.message);
  });

  socket.on("connect", () => {
    console.log("CONNECTED");
  });

  socket.on("disconnect", (reason) => {
    console.log("Disconnected", reason);
  });

  return socket;
}
