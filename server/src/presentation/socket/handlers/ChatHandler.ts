import type { IChatSessionRepository } from "#application/ports/repositories/IChatSessionRepository.js";
import type { ILogger } from "#application/ports/services/ILogger.js";
import type { Socket } from "socket.io";

export class ChatHandler {
  constructor(
    private readonly _chatSessionRepo: IChatSessionRepository,
    private readonly logger: ILogger
  ) {}

  register(socket: Socket) {
    socket.on("chat:join-room", async (chatId) => {
      try {
        this.logger.info("User Joining Chat", { chatId });

        const chatSession = await this._chatSessionRepo.findById(chatId);

        if (!chatSession) {
          socket.emit("chat:error", {
            message: "Invalid chat session",
          });
          return;
        }

        const userId = socket.data.user.id;

        if (
          chatSession.doctorId !== userId &&
          chatSession.patientId !== userId
        ) {
          socket.emit("chat:error", {
            message: "Unauthorized",
          });
          return;
        }

        socket.join(this._room(chatId));

        this.logger.info("User Joined Chat", {
          chatId,
          userId,
        });
      } catch (error) {
        this.logger.error("Failed to join chat", error);

        socket.emit("chat:error", {
          message: "Failed to join chat",
        });
      }
    });
  }

  private _room(chatId: string) {
    return `chat-room:${chatId}`;
  }
}
