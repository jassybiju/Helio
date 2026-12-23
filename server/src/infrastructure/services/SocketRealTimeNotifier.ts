import type { IRealTimeNotifier } from "#application/ports/services/IRealTimeNotifier.js";
import type { Server } from "socket.io";

export class SocketRealTimeNotifier implements IRealTimeNotifier {
  constructor(private readonly getIO: () => Server) {}

  async emitToRoom(
    room: string,
    event: string,
    payload: unknown
  ): Promise<void> {
    this.getIO().to(room).emit(event, payload);
  }
}
