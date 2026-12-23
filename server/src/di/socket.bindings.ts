import { ContainerModule } from "inversify";
import { Server as SocketIOServer } from "socket.io";
import { ChatSessionRepository } from "#infrastructure/database/repositories/ChatSessionRepository.js";
import { PinoLoggerService } from "#infrastructure/services/PinoLoggerService.js";
import { SocketRealTimeNotifier } from "#infrastructure/services/SocketRealTimeNotifier.js";
import {
  createSocketIO,
  SocketServer,
} from "#infrastructure/socket/SocketServer.js";
import { ChatHandler } from "../presentation/socket/handlers/ChatHandler.js";
import { SignalingHandler } from "../presentation/socket/handlers/SignalingHandler.js";
import { bindClass } from "./bindClass.js";
import { GET_SOCKET_IO, HTTP_SERVER } from "./identifiers.js";

export const socketBindings = new ContainerModule(({ bind }) => {
  bind(SocketIOServer).toResolvedValue(createSocketIO, [HTTP_SERVER]);
  // HTTP routes resolve the notifier before the HTTP server is created.
  bind(GET_SOCKET_IO).toFactory((context) => () => context.get(SocketIOServer));
  bindClass(bind, SocketRealTimeNotifier, GET_SOCKET_IO);
  bindClass(bind, ChatHandler, ChatSessionRepository, PinoLoggerService);
  bindClass(bind, SignalingHandler, SocketIOServer, PinoLoggerService);
  bindClass(
    bind,
    SocketServer,
    SocketIOServer,
    SignalingHandler,
    ChatHandler,
    PinoLoggerService
  );
});
