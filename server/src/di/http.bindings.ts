import { createDocumentUpload } from "#config/multer.config.js";
import { ContainerModule } from "inversify";
import { bindClass } from "./bindClass.js";
import { AddMoneyUseCase } from "#application/use-cases/wallet/addMoney/AddMoneyUseCase.js";
import { AddMoneyVerifyUseCase } from "#application/use-cases/wallet/addMoney/AddMoneyVerifyUseCase.js";
import { AppointmentRepository } from "#infrastructure/database/repositories/AppointmentRepository.js";
import { CheckBlockMiddleware } from "../presentation/http/middlewares/checkBlocked.middleware.js";
import { ConsultationRepository } from "#infrastructure/database/repositories/ConsultationRepository.js";
import { CreateSpecialtyUseCase } from "#application/use-cases/CreateSpecialtyUseCase.js";
import { ExpiryAppointmentsUseCase } from "#application/use-cases/patient/appointments/expiryAppointments/ExpiryAppointmentsUseCase.js";
import { GeneratePDFController } from "../presentation/http/controllers/pdf.controller.js";
import { GeneratePatientAppointmentPDFUseCase } from "#application/use-cases/pdf/patientAppointment/GeneratePatientAppointmentPDFUseCase.js";
import { GeneratePatientInvoicePDFUseCase } from "#application/use-cases/pdf/patientInvoice/GeneratePatientInvoicePDFUseCase.js";
import { GetAllNotificationuseCase } from "#application/use-cases/notification/getAllNotification/GetAllNotificationuseCase.js";
import { GetAllSpecialtyUseCase } from "#application/use-cases/GetAllSpecialtyUseCase.js";
import { GetSpecialtiesUseCase } from "#application/use-cases/GetSpecialtiesUseCase.js";
import { GetWalletUseCase } from "#application/use-cases/wallet/getWallet/GetWalletUseCase.js";
import { GotenbergPdfGenerator } from "#infrastructure/pdf/GotenbergPdfGenerator.js";
import { HandlebarsTemplateRenderer } from "#infrastructure/pdf/HandlerbarsTemplateRenderer.js";
import { MongoDoctorRepository } from "#infrastructure/database/repositories/MongoDoctorRepository.js";
import { MongoUnitOfWork } from "#infrastructure/database/unitOfWork/MongoUnitOfWork.js";
import { NanoidGenerator } from "#infrastructure/services/NanoidGenerator.js";
import { NotificationController } from "../presentation/http/controllers/notification.controller.js";
import { NotificationRepository } from "#infrastructure/database/repositories/NotificationRepository.js";
import { PDF_TYPE } from "#shared/types/pdf.type.js";
import { PatientRepository } from "#infrastructure/database/repositories/MongoPatientRepository.js";
import { PdfDispatcher } from "#application/service/PdfDispatcher.js";
import { PinoLoggerService } from "#infrastructure/services/PinoLoggerService.js";
import { RemoveSpecialtyUseCase } from "#application/use-cases/RemoveSpecialtyUseCase.js";
import { SpecialtyController } from "../presentation/http/controllers/speciality.controller.js";
import { SpecialtyRepository } from "#infrastructure/database/repositories/SpecialityRepository.js";
import { WalletController } from "../presentation/http/controllers/wallet.controller.js";
import { WalletRepository } from "#infrastructure/database/repositories/WalletRepository.js";
import { WalletTransactionRepository } from "#infrastructure/database/repositories/WalletTransactionRepository.js";
import type { IPdfUseCase } from "#application/ports/use-cases/pdf/IPdfUseCase.js";
import { DOCUMENT_UPLOAD, RAZORPAY } from "./identifiers.js";

export const httpBindings = new ContainerModule(({ bind }) => {
  bind(DOCUMENT_UPLOAD).toResolvedValue(createDocumentUpload, [
    PinoLoggerService,
  ]);
  bindClass(
    bind,
    ExpiryAppointmentsUseCase,
    PinoLoggerService,
    AppointmentRepository
  );
  bindClass(
    bind,
    CheckBlockMiddleware,
    PatientRepository,
    MongoDoctorRepository
  );
  bindClass(
    bind,
    GetAllNotificationuseCase,
    PinoLoggerService,
    NotificationRepository
  );
  bindClass(bind, NotificationController, GetAllNotificationuseCase);
  bindClass(bind, HandlebarsTemplateRenderer);
  bindClass(
    bind,
    GeneratePatientAppointmentPDFUseCase,
    PinoLoggerService,
    PatientRepository,
    MongoDoctorRepository,
    ConsultationRepository,
    AppointmentRepository,
    HandlebarsTemplateRenderer,
    GotenbergPdfGenerator
  );
  bindClass(
    bind,
    GeneratePatientInvoicePDFUseCase,
    PinoLoggerService,
    PatientRepository,
    AppointmentRepository,
    MongoDoctorRepository,
    HandlebarsTemplateRenderer,
    GotenbergPdfGenerator
  );
  bindClass(bind, GeneratePDFController, PdfDispatcher);
  bindClass(bind, GetSpecialtiesUseCase, SpecialtyRepository);
  bindClass(
    bind,
    CreateSpecialtyUseCase,
    SpecialtyRepository,
    NanoidGenerator,
    PinoLoggerService
  );
  bindClass(
    bind,
    RemoveSpecialtyUseCase,
    SpecialtyRepository,
    PinoLoggerService
  );
  bindClass(
    bind,
    GetAllSpecialtyUseCase,
    PinoLoggerService,
    SpecialtyRepository
  );
  bindClass(
    bind,
    SpecialtyController,
    GetSpecialtiesUseCase,
    CreateSpecialtyUseCase,
    RemoveSpecialtyUseCase,
    GetAllSpecialtyUseCase
  );
  bindClass(
    bind,
    GetWalletUseCase,
    PinoLoggerService,
    WalletRepository,
    WalletTransactionRepository
  );
  bindClass(
    bind,
    AddMoneyUseCase,
    PinoLoggerService,
    WalletRepository,
    WalletTransactionRepository,
    NanoidGenerator,
    RAZORPAY,
    MongoUnitOfWork
  );
  bindClass(
    bind,
    AddMoneyVerifyUseCase,
    PinoLoggerService,
    WalletRepository,
    WalletTransactionRepository
  );
  bindClass(
    bind,
    WalletController,
    GetWalletUseCase,
    AddMoneyUseCase,
    AddMoneyVerifyUseCase
  );
  bind(PdfDispatcher).toDynamicValue(
    (context) =>
      new PdfDispatcher(
        new Map<PDF_TYPE, IPdfUseCase>([
          [
            PDF_TYPE.PATIENT_APPOINTMENT,
            context.get(GeneratePatientAppointmentPDFUseCase),
          ],
          [
            PDF_TYPE.PATIENT_INVOICE,
            context.get(GeneratePatientInvoicePDFUseCase),
          ],
        ])
      )
  );
});
