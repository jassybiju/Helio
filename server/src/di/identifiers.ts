import type { ServiceIdentifier } from "inversify";
import type { Server as HttpServer } from "node:http";
import type { Queue } from "bullmq";
import type { Multer } from "multer";
import type Razorpay from "razorpay";
import type { RedisClientType } from "redis";
import type { Server as SocketIOServer } from "socket.io";
import type { LangchainQdrantVectorStoreService } from "#infrastructure/ai/vectorStore/LangchainQdrantVectorStoreService.js";
import type { createBookingGraph } from "#infrastructure/ai/graph/chat/chat.graph.js";
import type { createBookingTools } from "#infrastructure/ai/graph/chat/chat.tools.js";
import type { IPDFGeneratorService } from "#application/ports/services/IPDFGeneratorService.js";
import type { createEmailWorker } from "../workers/createEmailWorker.js";

export const PDF_GENERATOR = Symbol(
  "PDF generator"
) as ServiceIdentifier<IPDFGeneratorService>;

export const RAZORPAY = Symbol("Razorpay") as ServiceIdentifier<() => Razorpay>;
export const RAZORPAY_CLIENT = Symbol(
  "Razorpay client"
) as ServiceIdentifier<Razorpay>;
export const REDIS_CLIENT = Symbol(
  "Redis client"
) as ServiceIdentifier<RedisClientType>;
export const EMAIL_QUEUE = Symbol("Email queue") as ServiceIdentifier<Queue>;
export const EMAIL_WORKER = Symbol("Email worker") as ServiceIdentifier<
  ReturnType<typeof createEmailWorker>
>;
export const GET_EMAIL_QUEUE = Symbol(
  "Email queue accessor"
) as ServiceIdentifier<() => Queue>;
export const DOCUMENT_UPLOAD = Symbol(
  "Document upload"
) as ServiceIdentifier<Multer>;
export const HTTP_SERVER = Symbol(
  "HTTP server"
) as ServiceIdentifier<HttpServer>;
export const GET_SOCKET_IO = Symbol("Socket.IO accessor") as ServiceIdentifier<
  () => SocketIOServer
>;
export const BOOKING_TOOLS = Symbol("Booking tools") as ServiceIdentifier<
  ReturnType<typeof createBookingTools>
>;
export const BOOKING_GRAPH = Symbol("Booking graph") as ServiceIdentifier<
  ReturnType<typeof createBookingGraph>
>;
export const VECTOR_STORE = Symbol(
  "Vector store"
) as ServiceIdentifier<LangchainQdrantVectorStoreService | null>;
