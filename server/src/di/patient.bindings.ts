import { ContainerModule } from "inversify";
import { bindClass } from "./bindClass.js";
import { AddPatientAllergenUseCase } from "#application/use-cases/patient/profile/addPatientAllergen/AddPatientAllergenUseCase.js";
import { AddPatientConditionUseCase } from "#application/use-cases/patient/profile/addPatientCondition/AddPatientConditionUseCase.js";
import { AppointmentRepository } from "#infrastructure/database/repositories/AppointmentRepository.js";
import { BcryptPasswordService } from "#infrastructure/services/BcryptPasswordService.js";
import { ChangePasswordUseCase } from "#application/use-cases/patient/profile/changePassword/ChangePasswordUseCase.js";
import { ChatSessionRepository } from "#infrastructure/database/repositories/ChatSessionRepository.js";
import { CheckoutAppointmentUseCase } from "#application/use-cases/patient/appointments/checkoutAppointment/CheckoutAppointmentUseCase.js";
import { CompletePatientProfileUseCase } from "#application/use-cases/patient/profile/completeProfile/CompletePatientProfileUseCase.js";
import { ConsultationRepository } from "#infrastructure/database/repositories/ConsultationRepository.js";
import { CreateAppointmentUseCase } from "#application/use-cases/patient/appointments/createAppointment/CreateAppointmentUseCase.js";
import { DoctorBlockShiftRepository } from "#infrastructure/database/repositories/DoctorBlockShiftRepository.js";
import { DoctorShiftRepository } from "#infrastructure/database/repositories/DoctorShiftRepository.js";
import { GetAppointmentUseCase } from "#application/use-cases/patient/appointments/getAppointment/GetAppointmentUseCase.js";
import { GetPatientDashboardUseCase } from "#application/use-cases/patient/dashboard/getDashboard/GetPatientDashboardUseCase.js";
import { GetPatientLabReportUseCase } from "#application/use-cases/patient/appointments/lab/getLabReport/GetPatientLabReportUseCase.js";
import { GetPatientLiveQueueUseCase } from "#application/use-cases/patient/appointments/getLiveQueue/GetPatientLiveQueueUseCase.js";
import { GetPatientProfileUseCase } from "#application/use-cases/patient/profile/getPatientProfile/GetPatientProfileUseCase.js";
import { GetRescheduledSlotsUseCase } from "#application/use-cases/patient/appointments/cancellation/getResheduledSlots/GetRescheduledSlotsUseCase.js";
import { GetSlotUseCase } from "#application/use-cases/patient/appointments/getSlots/GetSlotUseCase.js";
import { LabReportRepository } from "#infrastructure/database/repositories/LabReportRepository.js";
import { MongoDoctorRepository } from "#infrastructure/database/repositories/MongoDoctorRepository.js";
import { MongoUnitOfWork } from "#infrastructure/database/unitOfWork/MongoUnitOfWork.js";
import { NanoidGenerator } from "#infrastructure/services/NanoidGenerator.js";
import { NotificationService } from "#application/service/NotificationService.js";
import { PatientAddReviewUseCase } from "#application/use-cases/patient/review/addReview/PatientAddReviewUseCase.js";
import { PatientAppointmentCancellationUseCase } from "#application/use-cases/patient/appointments/cancellation/patientCancel/PatientAppointmentCancellationUseCase.js";
import { PatientAppointmentController } from "../presentation/http/controllers/patient/appointment/appointment.controller.js";
import { PatientChatController } from "../presentation/http/controllers/patient/chat.controller.js";
import { PatientDashboardController } from "../presentation/http/controllers/patient/dashboard.controller.js";
import { PatientDoctorController } from "../presentation/http/controllers/patient/appointment/search.controller.js";
import { GetAllAppointmentUseCase as PatientGetAllAppointmentUseCase } from "#application/use-cases/patient/appointments/getAllAppointments/GetAllAppointmentUseCase.js";
import { GetChatListUseCase as PatientGetChatListUseCase } from "#application/use-cases/chat/getChatList/GetChatListUseCase.js";
import { GetChatUseCase as PatientGetChatUseCase } from "#application/use-cases/chat/getChat/GetChatUseCase.js";
import { PatientLabReportController } from "../presentation/http/controllers/patient/lab.controller.js";
import { PatientProfileController } from "../presentation/http/controllers/patient/profile.controller.js";
import { PatientRepository } from "#infrastructure/database/repositories/MongoPatientRepository.js";
import { PatientRescheduleAppointmentUseCase } from "#application/use-cases/patient/appointments/cancellation/reschedulePatient/PatientRescheduleAppointmentUseCase.js";
import { PatientReviewController } from "../presentation/http/controllers/patient/review.controller.js";
import { SendMessageUseCase as PatientSendMessageUseCase } from "#application/use-cases/chat/sendMessage/SendMessageUseCase.js";
import { PatientUpdateProfilePictureUseCase } from "#application/use-cases/patient/updateProfilePic/PatientUpdateProfilePictureUseCase.js";
import { PatientValidator } from "#application/validators/PatientValidator.js";
import { PaymentServiceFactory } from "#application/service/PaymentServiceFactory.js";
import { PinoLoggerService } from "#infrastructure/services/PinoLoggerService.js";
import { RemovePatientAllergenUseCase } from "#application/use-cases/patient/profile/removePatientAllergen/RemovePatientAllergenUseCase.js";
import { RemovePatientConditionUseCase } from "#application/use-cases/patient/profile/removePatientCondition/RemovePatientConditionUseCase.js";
import { RespondPatientCancelAndRefundAppointmentUseCase } from "#application/use-cases/patient/appointments/cancellation/cancelAndRefundResponse/RespondPatientCancelAndRefundUseCase.js";
import { RespondPatientResheduleAppointmentUseCase } from "#application/use-cases/patient/appointments/cancellation/reschedule/RespondPatientResheduleAppointmentUseCase.js";
import { ReviewRepository } from "#infrastructure/database/repositories/ReviewRepository.js";
import { ProfilePictureStorage } from "#infrastructure/services/ProfilePictureStorage.js";
import { S3FileUploadService } from "#infrastructure/services/S3FileUploadService.js";
import { SearchDoctorsUseCase } from "#application/use-cases/patient/appointments/searchDoctors/SearchDoctorsUseCase.js";
import { SlotGenerator } from "#application/service/SlotGenerator.js";
import { UpdatePatientProfileUseCase } from "#application/use-cases/patient/profile/updatePatientProfile/UpdatePatientProfileUseCase.js";
import { UploadPatientLabReportUseCase } from "#application/use-cases/patient/appointments/lab/uploadLabReport/UploadPatientLabReportUseCase.js";
import { VerifyAppointmentPaymentUseCase } from "#application/use-cases/patient/appointments/verifyPayment/VerifyAppointmentPaymentUseCase.js";
import { WalletRepository } from "#infrastructure/database/repositories/WalletRepository.js";
import { WalletTransactionRepository } from "#infrastructure/database/repositories/WalletTransactionRepository.js";

export const patientBindings = new ContainerModule(({ bind }) => {
  bindClass(
    bind,
    CreateAppointmentUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    DoctorShiftRepository,
    AppointmentRepository,
    NanoidGenerator,
    NotificationService
  );
  bindClass(
    bind,
    GetAppointmentUseCase,
    PinoLoggerService,
    PatientRepository,
    AppointmentRepository,
    ConsultationRepository,
    MongoDoctorRepository,
    ChatSessionRepository
  );
  bindClass(
    bind,
    CheckoutAppointmentUseCase,
    PinoLoggerService,
    AppointmentRepository,
    PaymentServiceFactory
  );
  bindClass(
    bind,
    PatientGetAllAppointmentUseCase,
    PinoLoggerService,
    PatientRepository,
    AppointmentRepository,
    MongoDoctorRepository,
    ConsultationRepository,
    LabReportRepository,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    VerifyAppointmentPaymentUseCase,
    PinoLoggerService,
    AppointmentRepository
  );
  bindClass(
    bind,
    GetPatientLiveQueueUseCase,
    PinoLoggerService,
    PatientRepository,
    AppointmentRepository
  );
  bindClass(
    bind,
    GetRescheduledSlotsUseCase,
    PinoLoggerService,
    PatientRepository,
    MongoDoctorRepository,
    AppointmentRepository,
    DoctorShiftRepository,
    DoctorBlockShiftRepository,
    SlotGenerator
  );
  bindClass(
    bind,
    RespondPatientResheduleAppointmentUseCase,
    PinoLoggerService,
    AppointmentRepository,
    PatientRepository,
    MongoDoctorRepository,
    DoctorShiftRepository,
    NanoidGenerator,
    MongoUnitOfWork
  );
  bindClass(
    bind,
    RespondPatientCancelAndRefundAppointmentUseCase,
    PinoLoggerService,
    PatientRepository,
    AppointmentRepository,
    WalletRepository,
    WalletTransactionRepository,
    NanoidGenerator,
    MongoUnitOfWork
  );
  bindClass(
    bind,
    PatientAppointmentCancellationUseCase,
    PinoLoggerService,
    PatientRepository,
    AppointmentRepository,
    WalletRepository,
    WalletTransactionRepository,
    NanoidGenerator,
    MongoUnitOfWork
  );
  bindClass(
    bind,
    PatientRescheduleAppointmentUseCase,
    PinoLoggerService,
    AppointmentRepository,
    PatientRepository,
    MongoDoctorRepository,
    DoctorShiftRepository,
    NanoidGenerator,
    MongoUnitOfWork
  );
  bindClass(
    bind,
    PatientAppointmentController,
    CreateAppointmentUseCase,
    GetAppointmentUseCase,
    CheckoutAppointmentUseCase,
    PatientGetAllAppointmentUseCase,
    GetPatientLiveQueueUseCase,
    VerifyAppointmentPaymentUseCase,
    GetRescheduledSlotsUseCase,
    RespondPatientResheduleAppointmentUseCase,
    RespondPatientCancelAndRefundAppointmentUseCase,
    PatientAppointmentCancellationUseCase,
    PatientRescheduleAppointmentUseCase
  );
  bindClass(
    bind,
    SearchDoctorsUseCase,
    PinoLoggerService,
    DoctorShiftRepository,
    MongoDoctorRepository,
    SlotGenerator,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    GetSlotUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    DoctorShiftRepository,
    DoctorBlockShiftRepository,
    SlotGenerator,
    AppointmentRepository,
    ReviewRepository,
    PatientRepository,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    PatientDoctorController,
    SearchDoctorsUseCase,
    GetSlotUseCase
  );
  bindClass(
    bind,
    PatientChatController,
    PatientSendMessageUseCase,
    PatientGetChatListUseCase,
    PatientGetChatUseCase
  );
  bindClass(
    bind,
    GetPatientDashboardUseCase,
    PinoLoggerService,
    PatientRepository,
    AppointmentRepository
  );
  bindClass(bind, PatientDashboardController, GetPatientDashboardUseCase);
  bindClass(
    bind,
    GetPatientLabReportUseCase,
    PinoLoggerService,
    PatientRepository,
    LabReportRepository,
    S3FileUploadService
  );
  bindClass(
    bind,
    UploadPatientLabReportUseCase,
    PinoLoggerService,
    PatientRepository,
    LabReportRepository,
    S3FileUploadService
  );
  bindClass(
    bind,
    PatientLabReportController,
    GetPatientLabReportUseCase,
    UploadPatientLabReportUseCase
  );
  bindClass(
    bind,
    CompletePatientProfileUseCase,
    PinoLoggerService,
    PatientRepository
  );
  bindClass(
    bind,
    GetPatientProfileUseCase,
    PinoLoggerService,
    PatientRepository,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    AddPatientAllergenUseCase,
    PinoLoggerService,
    PatientRepository,
    NanoidGenerator
  );
  bindClass(
    bind,
    RemovePatientAllergenUseCase,
    PinoLoggerService,
    PatientRepository
  );
  bindClass(
    bind,
    AddPatientConditionUseCase,
    PinoLoggerService,
    PatientRepository,
    NanoidGenerator
  );
  bindClass(
    bind,
    RemovePatientConditionUseCase,
    PinoLoggerService,
    PatientRepository
  );
  bindClass(
    bind,
    ChangePasswordUseCase,
    PinoLoggerService,
    PatientRepository,
    BcryptPasswordService,
    PatientValidator
  );
  bindClass(
    bind,
    UpdatePatientProfileUseCase,
    PinoLoggerService,
    PatientRepository
  );
  bindClass(
    bind,
    PatientUpdateProfilePictureUseCase,
    PinoLoggerService,
    PatientRepository,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    PatientProfileController,
    CompletePatientProfileUseCase,
    GetPatientProfileUseCase,
    AddPatientAllergenUseCase,
    RemovePatientAllergenUseCase,
    AddPatientConditionUseCase,
    RemovePatientConditionUseCase,
    ChangePasswordUseCase,
    UpdatePatientProfileUseCase,
    PatientUpdateProfilePictureUseCase
  );
  bindClass(
    bind,
    PatientAddReviewUseCase,
    PinoLoggerService,
    PatientRepository,
    MongoDoctorRepository,
    ReviewRepository,
    AppointmentRepository,
    NanoidGenerator
  );
  bindClass(bind, PatientReviewController, PatientAddReviewUseCase);
});
