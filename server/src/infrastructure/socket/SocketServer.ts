import { Server } from "socket.io";
import type { Server as HttpServer } from "node:http";
import type { ILogger } from "#application/ports/services/ILogger.js";
import type { SignalingHandler } from "../../presentation/socket/handlers/SignalingHandler.js";
import type { ChatHandler } from "../../presentation/socket/handlers/ChatHandler.js";
import { socketAuthMiddleware } from "../../presentation/socket/middlewares/socket.middleware.js";

export function createSocketIO(httpServer: HttpServer): Server {
  const allowedOrigins = new Set(
    (process.env.CORS_ORIGINS ?? "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean)
  );

  return new Server(httpServer, {
    cors: {
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.has(origin)) {
          return callback(null, true);
        }
        return callback(new Error("Not allowed by CORS"));
      },
      credentials: true,
    },
  });
}

export class SocketServer {
  constructor(
    private readonly io: Server,
    private readonly signalingHandler: SignalingHandler,
    private readonly chatHandler: ChatHandler,
    private readonly logger: ILogger
  ) {}

  public initialize(): void {
    this.io.use(socketAuthMiddleware);
    this.io.on("connection", (socket) => {
      socket.join(`user:${socket.data.user.role}:${socket.data.user.id}`);

      this.logger.info(
        "USER JOINED",
        `user:${socket.data.user.role}:${socket.data.user.id}`
      );
      this.signalingHandler.register(socket);
      this.chatHandler.register(socket);
      socket.on("disconnect", () => {
        this.logger.info("Disconnected", socket.id);
      });
    });
  }
}
