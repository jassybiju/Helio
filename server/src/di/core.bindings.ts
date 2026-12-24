import { ContainerModule } from "inversify";
import { bindClass } from "./bindClass.js";
import { AdminRepository } from "#infrastructure/database/repositories/AdminRepository.js";
import { AppointmentRepository } from "#infrastructure/database/repositories/AppointmentRepository.js";
import { BcryptPasswordService } from "#infrastructure/services/BcryptPasswordService.js";
import { BullMQMessageQueue } from "#infrastructure/services/BullMQMessageQueue.js";
import { ChatMessageRepository } from "#infrastructure/database/repositories/ChatMessageRepository.js";
import { ChatSessionRepository } from "#infrastructure/database/repositories/ChatSessionRepository.js";
import { ConsultationRepository } from "#infrastructure/database/repositories/ConsultationRepository.js";
import { CreateAdminUseCase } from "#application/use-cases/admin/auth/CreateAdminUseCase.js";
import { CryptoRefreshTokenService } from "#infrastructure/services/CryptoRefreshTokenService.js";
import { DoctorBlockShiftRepository } from "#infrastructure/database/repositories/DoctorBlockShiftRepository.js";
import { DoctorShiftRepository } from "#infrastructure/database/repositories/DoctorShiftRepository.js";
import { DoctorValidator } from "#application/validators/DoctorValidator.js";
import { EmailService } from "#infrastructure/services/EmailService.js";
import { GoogleAuthService } from "#infrastructure/services/GoogleAuthService.js";
import { GotenbergPdfGenerator } from "#infrastructure/pdf/GotenbergPdfGenerator.js";
import { HandlebarsTemplateRenderer } from "#infrastructure/pdf/HandlerbarsTemplateRenderer.js";
import { PdfKitGenerator } from "#infrastructure/pdf/PdfKitGenerator.js";
import { JWTAccessTokenService } from "#infrastructure/services/JWTAccessTokenService.js";
import { LabReportRepository } from "#infrastructure/database/repositories/LabReportRepository.js";
import { MongoDoctorRepository } from "#infrastructure/database/repositories/MongoDoctorRepository.js";
import { MongoUnitOfWork } from "#infrastructure/database/unitOfWork/MongoUnitOfWork.js";
import { NanoidGenerator } from "#infrastructure/services/NanoidGenerator.js";
import { NotificationRepository } from "#infrastructure/database/repositories/NotificationRepository.js";
import { NotificationService } from "#application/service/NotificationService.js";
import { OTPService } from "#infrastructure/services/OTPService.js";
import { PatientRepository } from "#infrastructure/database/repositories/MongoPatientRepository.js";
import { PatientValidator } from "#application/validators/PatientValidator.js";
import { PaymentServiceFactory } from "#application/service/PaymentServiceFactory.js";
import { PinoLoggerService } from "#infrastructure/services/PinoLoggerService.js";
import { RazorpayPaymentService } from "#infrastructure/services/RazorpayPaymentService.js";
import { RedisOTPRepository } from "#infrastructure/database/repositories/RedisOTPRepository.js";
import { RedisResetTokenService } from "#infrastructure/services/RedisResetTokenService.js";
import { RedisSessionRepository } from "#infrastructure/database/repositories/RedisSessionRepository.js";
import { ReviewRepository } from "#infrastructure/database/repositories/ReviewRepository.js";
import { S3FileUploadService } from "#infrastructure/services/S3FileUploadService.js";
import { SlotGenerator } from "#application/service/SlotGenerator.js";
import { SocketRealTimeNotifier } from "#infrastructure/services/SocketRealTimeNotifier.js";
import { SpecialtyRepository } from "#infrastructure/database/repositories/SpecialityRepository.js";
import { WalletPaymentService } from "#infrastructure/services/WalletPaymentService.js";
import { WalletRepository } from "#infrastructure/database/repositories/WalletRepository.js";
import { WalletTransactionRepository } from "#infrastructure/database/repositories/WalletTransactionRepository.js";
import {
  EMAIL_QUEUE,
  EMAIL_WORKER,
  GET_EMAIL_QUEUE,
  PDF_GENERATOR,
  RAZORPAY,
  RAZORPAY_CLIENT,
  REDIS_CLIENT,
} from "./identifiers.js";
import { createEmailQueue } from "#config/bullmq.config.js";
import { createEmailWorker } from "../workers/createEmailWorker.js";
import { createRedisClient } from "#config/redis.config.js";
import { createRazorpay } from "#config/razorpay.config.js";

export const coreBindings = new ContainerModule(({ bind }) => {
  bindClass(bind, AppointmentRepository, PinoLoggerService);
  bindClass(bind, CryptoRefreshTokenService);
  bindClass(bind, JWTAccessTokenService);
  bindClass(bind, BcryptPasswordService);
  bindClass(bind, RedisSessionRepository, PinoLoggerService, REDIS_CLIENT);
  bindClass(bind, AdminRepository);
  bindClass(bind, PatientRepository, PinoLoggerService);
  bindClass(bind, MongoDoctorRepository, PinoLoggerService);
  bindClass(bind, WalletTransactionRepository, PinoLoggerService);
  bindClass(bind, WalletRepository, PinoLoggerService);
  bindClass(bind, S3FileUploadService);
  bindClass(bind, ChatSessionRepository, PinoLoggerService);
  bindClass(bind, ConsultationRepository, PinoLoggerService);
  bindClass(bind, NanoidGenerator);
  bindClass(bind, MongoUnitOfWork);
  bindClass(bind, OTPService);
  bindClass(bind, RedisResetTokenService, PinoLoggerService, REDIS_CLIENT);
  bindClass(bind, EmailService, PinoLoggerService);
  bindClass(bind, GoogleAuthService);
  bindClass(bind, BullMQMessageQueue, PinoLoggerService, GET_EMAIL_QUEUE);
  bindClass(bind, RedisOTPRepository, PinoLoggerService, REDIS_CLIENT);
  bindClass(
    bind,
    DoctorValidator,
    MongoDoctorRepository,
    BcryptPasswordService
  );
  bindClass(bind, ChatMessageRepository, PinoLoggerService);
  bindClass(bind, LabReportRepository, PinoLoggerService);
  bindClass(bind, DoctorShiftRepository, PinoLoggerService);
  bindClass(bind, DoctorBlockShiftRepository, PinoLoggerService);
  bindClass(bind, NotificationRepository, PinoLoggerService);
  bindClass(
    bind,
    NotificationService,
    NotificationRepository,
    NanoidGenerator,
    SocketRealTimeNotifier
  );
  bindClass(bind, SlotGenerator);
  bindClass(
    bind,
    WalletPaymentService,
    WalletRepository,
    AppointmentRepository,
    WalletTransactionRepository,
    NanoidGenerator,
    MongoUnitOfWork
  );
  bindClass(bind, RazorpayPaymentService, RAZORPAY);
  bindClass(
    bind,
    PaymentServiceFactory,
    WalletPaymentService,
    RazorpayPaymentService
  );
  bindClass(bind, ReviewRepository, PinoLoggerService);
  bindClass(bind, PatientValidator, PatientRepository, BcryptPasswordService);
  bindClass(bind, SpecialtyRepository);
  bindClass(bind, PinoLoggerService);
  bind(REDIS_CLIENT).toDynamicValue(createRedisClient);
  bind(EMAIL_QUEUE).toDynamicValue(createEmailQueue);
  bind(EMAIL_WORKER).toResolvedValue(createEmailWorker, [
    EmailService,
    PinoLoggerService,
  ]);
  bind(GET_EMAIL_QUEUE).toFactory((context) => () => context.get(EMAIL_QUEUE));
  bind(RAZORPAY_CLIENT).toDynamicValue(createRazorpay);
  bind(RAZORPAY).toFactory((context) => () => context.get(RAZORPAY_CLIENT));
  bindClass(bind, HandlebarsTemplateRenderer);
  bind(PDF_GENERATOR).toDynamicValue((context) => {
    const provider = process.env.PDF_PROVIDER?.trim().toLowerCase() || "gotenberg";

    switch (provider) {
      case "gotenberg":
        return new GotenbergPdfGenerator(
          process.env.GOTENBERG_URL?.trim() || "http://gotenberg:3000",
          context.get(HandlebarsTemplateRenderer)
        );
      case "pdfkit":
        return new PdfKitGenerator();
      default:
        throw new Error("PDF_PROVIDER must be gotenberg or pdfkit");
    }
  });
  bindClass(
    bind,
    CreateAdminUseCase,
    AdminRepository,
    NanoidGenerator,
    BcryptPasswordService,
    WalletRepository
  );
});
