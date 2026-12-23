import { ContainerModule } from "inversify";
import { bindClass } from "./bindClass.js";
import { AppointmentRepository } from "#infrastructure/database/repositories/AppointmentRepository.js";
import { BcryptPasswordService } from "#infrastructure/services/BcryptPasswordService.js";
import { BlockDoctorSlotUseCase } from "#application/use-cases/doctor/slot/blockDoctorSlot/BlockDoctorSlotUseCase.js";
import { ChangeDoctorPasswordUseCase } from "#application/use-cases/doctor/profile/changePassword/DoctorChangePasswordUseCase.js";
import { ChatMessageRepository } from "#infrastructure/database/repositories/ChatMessageRepository.js";
import { ChatSessionRepository } from "#infrastructure/database/repositories/ChatSessionRepository.js";
import { CompleteDoctorProfileUseCase } from "#application/use-cases/doctor/profile/CompleteDoctorProfileUseCase.js";
import { ConsultationController } from "../presentation/http/controllers/doctor/consultation.controller.js";
import { ConsultationRepository } from "#infrastructure/database/repositories/ConsultationRepository.js";
import { DeleteDoctorBlockSlotUseCase } from "#application/use-cases/doctor/slot/deleteDoctorBlockSlot/DeleteDoctorBlockSlotUseCase.js";
import { DeleteDoctorScheduleUseCase } from "#application/use-cases/doctor/schedule/deleteDoctorSchedule/DeleteDoctorScheduleUseCase.js";
import { DoctorAddLabReportUseCase } from "#application/use-cases/doctor/consultation/labReport/DoctorAddLabReportUseCase.js";
import { DoctorAddPrescriptionUseCase } from "#application/use-cases/doctor/consultation/prescription/DoctorAddPrescriptionUseCase.js";
import { DoctorAppointmentController } from "../presentation/http/controllers/doctor/appointment.controller.js";
import { DoctorBlockShiftRepository } from "#infrastructure/database/repositories/DoctorBlockShiftRepository.js";
import { DoctorChatController } from "../presentation/http/controllers/doctor/chat.controller.js";
import { DoctorDashboardController } from "../presentation/http/controllers/doctor/dashboard.controller.js";
import { DoctorEndConsultationUseCase } from "#application/use-cases/doctor/consultation/endConsultation/DoctorEndConsultationUseCase.js";
import { DoctorProfileController } from "../presentation/http/controllers/doctor/profile.controller.js";
import { DoctorRemoveLabReportUseCase } from "#application/use-cases/doctor/consultation/labReport/DoctorRemoveLabReportUseCase.js";
import { DoctorRemovePrescriptionUseCase } from "#application/use-cases/doctor/consultation/prescription/DoctorRemovePrescriptionUseCase.js";
import { DoctorScheduleController } from "../presentation/http/controllers/doctor/schedule.controller.js";
import { DoctorShiftRepository } from "#infrastructure/database/repositories/DoctorShiftRepository.js";
import { DoctorSlotController } from "../presentation/http/controllers/doctor/slot.controller.js";
import { DoctorStartConsultationUseCase } from "#application/use-cases/doctor/appointment/startConsultation/DoctorStartConsultationUseCase.js";
import { DoctorUpdateConsultationNotesUseCase } from "#application/use-cases/doctor/consultation/updateNotes/DoctorUpdateConsultationNotesUseCase.js";
import { DoctorUpdateProfilePictureUseCase } from "#application/use-cases/doctor/profile/updateProfilePicture/DoctorUpdateProfilePictureUseCase.js";
import { DoctorUpdateVitalsUseCase } from "#application/use-cases/doctor/consultation/updateVitals/DoctorUpdateVitalsUseCase.js";
import { DoctorValidator } from "#application/validators/DoctorValidator.js";
import { DoctorVerificationController } from "../presentation/http/controllers/doctor/verification.controller.js";
import { DoctorViewAllAppointmentUseCase } from "#application/use-cases/doctor/appointment/doctorViewAllAppointment/DoctorViewAllAppointmentUseCase.js";
import { DoctorViewAppointmentUseCase } from "#application/use-cases/doctor/appointment/doctorViewAppointment/DoctorViewAppointmentUseCase.js";
import { DoctorViewConsultationUseCase } from "#application/use-cases/doctor/consultation/viewConsultation/DoctorViewConsultationUseCase.js";
import { DoctorViewHistoryUseCase } from "#application/use-cases/doctor/consultation/viewHistory/DoctorViewHistoryUseCase.js";
import { DoctorViewTodaysAppointmentUseCase } from "#application/use-cases/doctor/appointment/doctorViewTodaysAppointment/DoctorViewTodaysAppointmentUseCase.js";
import { GetDoctorBlockSlotUseCase } from "#application/use-cases/doctor/slot/getDoctorBlockSlot/GetDoctorBlockSlotUseCase.js";
import { GetDoctorDashboardUseCase } from "#application/use-cases/doctor/dashboard/getDoctorDashboard/GetDoctorDashboardUseCase.js";
import { GetDoctorProfileUseCase } from "#application/use-cases/doctor/profile/getDoctorProfile/GetDoctorProfileUseCase.js";
import { GetDoctorScheduleUseCase } from "#application/use-cases/doctor/schedule/getDoctorSchedule/GetDoctorScheduleUseCase.js";
import { GetDoctorWeeklySlotsUsecase } from "#application/use-cases/doctor/slot/getDoctorSlots/GetDoctorWeeklySlotsUseCase.js";
import { GetVerificationDetailsUseCase } from "#application/use-cases/doctor/verification/getVerificationDetails/GetVerificationDetailsUseCase.js";
import { LabReportRepository } from "#infrastructure/database/repositories/LabReportRepository.js";
import { MongoDoctorRepository } from "#infrastructure/database/repositories/MongoDoctorRepository.js";
import { MongoUnitOfWork } from "#infrastructure/database/unitOfWork/MongoUnitOfWork.js";
import { NanoidGenerator } from "#infrastructure/services/NanoidGenerator.js";
import { NotificationService } from "#application/service/NotificationService.js";
import { GetChatListUseCase as PatientGetChatListUseCase } from "#application/use-cases/chat/getChatList/GetChatListUseCase.js";
import { GetChatUseCase as PatientGetChatUseCase } from "#application/use-cases/chat/getChat/GetChatUseCase.js";
import { PatientRepository } from "#infrastructure/database/repositories/MongoPatientRepository.js";
import { SendMessageUseCase as PatientSendMessageUseCase } from "#application/use-cases/chat/sendMessage/SendMessageUseCase.js";
import { PinoLoggerService } from "#infrastructure/services/PinoLoggerService.js";
import { ResubmitVerificationUseCase } from "#application/use-cases/doctor/verification/resubmitVerification/ResubmitVerificationUseCase.js";
import { ProfilePictureStorage } from "#infrastructure/services/ProfilePictureStorage.js";
import { S3FileUploadService } from "#infrastructure/services/S3FileUploadService.js";
import { SetDoctorScheduleUseCase } from "#application/use-cases/doctor/schedule/SetDoctorScheduleUseCase.js";
import { SkipDoctorAppointmentUseCase } from "#application/use-cases/doctor/appointment/skipAppointment/SkipDoctorAppointmentUseCase.js";
import { SlotGenerator } from "#application/service/SlotGenerator.js";
import { SocketRealTimeNotifier } from "#infrastructure/services/SocketRealTimeNotifier.js";
import { UpdateDoctorFeeUseCase } from "#application/use-cases/doctor/profile/updateDoctorFee/UpdateDoctorFeeUseCase.js";
import { UpdateDoctorProfileUseCase } from "#application/use-cases/doctor/profile/updateDoctorProfile/UpdateDoctorProfileUseCase.js";
import { WalletRepository } from "#infrastructure/database/repositories/WalletRepository.js";
import { WalletTransactionRepository } from "#infrastructure/database/repositories/WalletTransactionRepository.js";

export const doctorBindings = new ContainerModule(({ bind }) => {
  bindClass(
    bind,
    DoctorViewAllAppointmentUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    AppointmentRepository
  );
  bindClass(
    bind,
    DoctorViewAppointmentUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    AppointmentRepository,
    PatientRepository,
    ConsultationRepository,
    ChatSessionRepository
  );
  bindClass(
    bind,
    DoctorStartConsultationUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    AppointmentRepository,
    ConsultationRepository,
    NanoidGenerator,
    MongoUnitOfWork
  );
  bindClass(
    bind,
    DoctorViewTodaysAppointmentUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    PatientRepository,
    AppointmentRepository,
    S3FileUploadService
  );
  bindClass(
    bind,
    SkipDoctorAppointmentUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    AppointmentRepository
  );
  bindClass(
    bind,
    DoctorAppointmentController,
    DoctorViewAllAppointmentUseCase,
    DoctorViewAppointmentUseCase,
    DoctorStartConsultationUseCase,
    DoctorViewTodaysAppointmentUseCase,
    SkipDoctorAppointmentUseCase
  );
  bindClass(
    bind,
    PatientSendMessageUseCase,
    PinoLoggerService,
    PatientRepository,
    MongoDoctorRepository,
    ChatSessionRepository,
    ChatMessageRepository,
    NanoidGenerator,
    SocketRealTimeNotifier,
    MongoUnitOfWork
  );
  bindClass(
    bind,
    PatientGetChatListUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    PatientRepository,
    ChatSessionRepository,
    ChatMessageRepository,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    PatientGetChatUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    PatientRepository,
    ChatSessionRepository,
    ChatMessageRepository,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    DoctorChatController,
    PatientSendMessageUseCase,
    PatientGetChatListUseCase,
    PatientGetChatUseCase
  );
  bindClass(
    bind,
    DoctorEndConsultationUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    AppointmentRepository,
    ConsultationRepository,
    ChatSessionRepository,
    NanoidGenerator,
    MongoUnitOfWork,
    WalletTransactionRepository,
    WalletRepository
  );
  bindClass(
    bind,
    DoctorUpdateVitalsUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    ConsultationRepository,
    AppointmentRepository
  );
  bindClass(
    bind,
    DoctorViewConsultationUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    PatientRepository,
    ConsultationRepository,
    AppointmentRepository,
    LabReportRepository
  );
  bindClass(
    bind,
    DoctorAddPrescriptionUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    ConsultationRepository,
    AppointmentRepository
  );
  bindClass(
    bind,
    DoctorRemovePrescriptionUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    ConsultationRepository,
    AppointmentRepository
  );
  bindClass(
    bind,
    DoctorUpdateConsultationNotesUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    ConsultationRepository,
    AppointmentRepository
  );
  bindClass(
    bind,
    DoctorAddLabReportUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    AppointmentRepository,
    ConsultationRepository,
    LabReportRepository,
    NanoidGenerator
  );
  bindClass(
    bind,
    DoctorRemoveLabReportUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    AppointmentRepository,
    LabReportRepository
  );
  bindClass(
    bind,
    DoctorViewHistoryUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    ConsultationRepository,
    AppointmentRepository,
    LabReportRepository,
    S3FileUploadService
  );
  bindClass(
    bind,
    ConsultationController,
    DoctorEndConsultationUseCase,
    DoctorViewConsultationUseCase,
    DoctorUpdateVitalsUseCase,
    DoctorAddPrescriptionUseCase,
    DoctorRemovePrescriptionUseCase,
    DoctorUpdateConsultationNotesUseCase,
    DoctorAddLabReportUseCase,
    DoctorRemoveLabReportUseCase,
    DoctorViewHistoryUseCase
  );
  bindClass(
    bind,
    GetDoctorDashboardUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    AppointmentRepository,
    PatientRepository,
    WalletRepository,
    WalletTransactionRepository
  );
  bindClass(bind, DoctorDashboardController, GetDoctorDashboardUseCase);
  bindClass(
    bind,
    CompleteDoctorProfileUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    S3FileUploadService
  );
  bindClass(
    bind,
    GetDoctorProfileUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    UpdateDoctorFeeUseCase,
    PinoLoggerService,
    MongoDoctorRepository
  );
  bindClass(
    bind,
    UpdateDoctorProfileUseCase,
    PinoLoggerService,
    MongoDoctorRepository
  );
  bindClass(
    bind,
    ChangeDoctorPasswordUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    BcryptPasswordService,
    DoctorValidator
  );
  bindClass(
    bind,
    DoctorUpdateProfilePictureUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    DoctorProfileController,
    CompleteDoctorProfileUseCase,
    GetDoctorProfileUseCase,
    UpdateDoctorFeeUseCase,
    UpdateDoctorProfileUseCase,
    ChangeDoctorPasswordUseCase,
    DoctorUpdateProfilePictureUseCase
  );
  bindClass(
    bind,
    SetDoctorScheduleUseCase,
    PinoLoggerService,
    MongoUnitOfWork,
    DoctorShiftRepository,
    NanoidGenerator,
    MongoDoctorRepository
  );
  bindClass(
    bind,
    GetDoctorScheduleUseCase,
    PinoLoggerService,
    DoctorShiftRepository
  );
  bindClass(
    bind,
    DeleteDoctorScheduleUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    DoctorShiftRepository
  );
  bindClass(
    bind,
    DoctorScheduleController,
    SetDoctorScheduleUseCase,
    GetDoctorScheduleUseCase,
    DeleteDoctorScheduleUseCase
  );
  bindClass(
    bind,
    GetDoctorWeeklySlotsUsecase,
    PinoLoggerService,
    MongoDoctorRepository,
    DoctorShiftRepository,
    SlotGenerator,
    DoctorBlockShiftRepository,
    AppointmentRepository
  );
  bindClass(
    bind,
    BlockDoctorSlotUseCase,
    PinoLoggerService,
    NanoidGenerator,
    DoctorBlockShiftRepository,
    AppointmentRepository,
    MongoUnitOfWork,
    NotificationService
  );
  bindClass(
    bind,
    GetDoctorBlockSlotUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    DoctorBlockShiftRepository
  );
  bindClass(
    bind,
    DeleteDoctorBlockSlotUseCase,
    PinoLoggerService,
    DoctorBlockShiftRepository,
    MongoDoctorRepository
  );
  bindClass(
    bind,
    DoctorSlotController,
    GetDoctorWeeklySlotsUsecase,
    BlockDoctorSlotUseCase,
    GetDoctorBlockSlotUseCase,
    DeleteDoctorBlockSlotUseCase
  );
  bindClass(
    bind,
    GetVerificationDetailsUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    S3FileUploadService
  );
  bindClass(
    bind,
    ResubmitVerificationUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    S3FileUploadService
  );
  bindClass(
    bind,
    DoctorVerificationController,
    GetVerificationDetailsUseCase,
    ResubmitVerificationUseCase
  );
});
