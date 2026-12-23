import { isFeatureEnabled } from "#config/features.config.js";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ContainerModule } from "inversify";
import { AIChatBotUseCase } from "#application/use-cases/ai/AIChatBot/AIChatBotUseCase.js";
import { SlotGenerator } from "#application/service/SlotGenerator.js";
import { LangGraphAIAgentService } from "#infrastructure/ai/agent/LangGraphAIAgentService.js";
import { createBookingGraph } from "#infrastructure/ai/graph/chat/chat.graph.js";
import { createBookingModel } from "#infrastructure/ai/graph/chat/chat.llm.js";
import { createBookingTools } from "#infrastructure/ai/graph/chat/chat.tools.js";
import { LangchainQdrantVectorStoreService } from "#infrastructure/ai/vectorStore/LangchainQdrantVectorStoreService.js";
import { AppointmentRepository } from "#infrastructure/database/repositories/AppointmentRepository.js";
import { DoctorBlockShiftRepository } from "#infrastructure/database/repositories/DoctorBlockShiftRepository.js";
import { DoctorShiftRepository } from "#infrastructure/database/repositories/DoctorShiftRepository.js";
import { MongoDoctorRepository } from "#infrastructure/database/repositories/MongoDoctorRepository.js";
import { SpecialtyRepository } from "#infrastructure/database/repositories/SpecialityRepository.js";
import { WalletRepository } from "#infrastructure/database/repositories/WalletRepository.js";
import { WalletTransactionRepository } from "#infrastructure/database/repositories/WalletTransactionRepository.js";
import { NotificationService } from "#application/service/NotificationService.js";
import { NanoidGenerator } from "#infrastructure/services/NanoidGenerator.js";
import { PinoLoggerService } from "#infrastructure/services/PinoLoggerService.js";
import { AIController } from "../presentation/http/controllers/ai.controller.js";
import { bindClass } from "./bindClass.js";
import { BOOKING_GRAPH, BOOKING_TOOLS, VECTOR_STORE } from "./identifiers.js";

export const aiBindings = new ContainerModule(({ bind }) => {
  bind(ChatGoogleGenerativeAI).toDynamicValue(createBookingModel);
  bind(BOOKING_TOOLS).toResolvedValue(createBookingTools, [
    MongoDoctorRepository,
    DoctorShiftRepository,
    DoctorBlockShiftRepository,
    AppointmentRepository,
    SpecialtyRepository,
    WalletRepository,
    WalletTransactionRepository,
    NanoidGenerator,
    NotificationService,
    SlotGenerator,
  ]);
  bind(BOOKING_GRAPH).toResolvedValue(createBookingGraph, [
    ChatGoogleGenerativeAI,
    BOOKING_TOOLS,
  ]);
  bind(VECTOR_STORE).toDynamicValue(() =>
    isFeatureEnabled("QDRANT_ENABLED")
      ? LangchainQdrantVectorStoreService.create()
      : null
  );
  bindClass(bind, LangGraphAIAgentService, PinoLoggerService, BOOKING_GRAPH);
  bindClass(
    bind,
    AIChatBotUseCase,
    PinoLoggerService,
    NanoidGenerator,
    VECTOR_STORE,
    LangGraphAIAgentService
  );
  bindClass(bind, AIController, AIChatBotUseCase);
});
