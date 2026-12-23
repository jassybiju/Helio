import { ContainerModule } from "inversify";
import { bindClass } from "./bindClass.js";
import { AdminAppointmentController } from "../presentation/http/controllers/admin/appointment.controller.js";
import { AdminDashboardController } from "../presentation/http/controllers/admin/dashboard.controller.js";
import { AdminDoctorController } from "../presentation/http/controllers/admin/doctor.controller.js";
import { GetAllAppointmentUseCase as AdminGetAllAppointmentUseCase } from "#application/use-cases/admin/appointments/getAllAppointment/GetAllAppointmentUseCase.js";
import { AdminPatientController } from "../presentation/http/controllers/admin/patient.controller.js";
import { AppointmentRepository } from "#infrastructure/database/repositories/AppointmentRepository.js";
import { ChangeDoctorApprovalStatusUseCase } from "#application/use-cases/admin/doctor/changeDoctorApprovalStatus/ChangeDoctorApprovalStatusUseCase.js";
import { GetAdminDashboardUseCase } from "#application/use-cases/admin/dashboard/getDashboard/GetAdminDashboardUseCase.js";
import { GetAllDoctorUseCase } from "#application/use-cases/admin/doctor/getAllDoctors/GetAllDoctosUseCase.js";
import { GetAllPatientsUseCase } from "#application/use-cases/admin/patient/getAllPatients/GetAllPatientsUseCase.js";
import { GetDoctorUseCase } from "#application/use-cases/admin/doctor/getDoctor/GetDoctorUseCase.js";
import { GetPatientUseCase } from "#application/use-cases/admin/patient/getPatient/GetPatientUseCase.js";
import { MongoDoctorRepository } from "#infrastructure/database/repositories/MongoDoctorRepository.js";
import { PatientRepository } from "#infrastructure/database/repositories/MongoPatientRepository.js";
import { PinoLoggerService } from "#infrastructure/services/PinoLoggerService.js";
import { ProfilePictureStorage } from "#infrastructure/services/ProfilePictureStorage.js";
import { S3FileUploadService } from "#infrastructure/services/S3FileUploadService.js";
import { ToggleBlockDoctorUseCase } from "#application/use-cases/admin/doctor/toggleBlock/ToggleBlockDoctorUseCase.js";
import { ToggleBlockPatientUseCase } from "#application/use-cases/admin/patient/toggleBlock/ToggleBlockPatientUseCase.js";
import { WalletRepository } from "#infrastructure/database/repositories/WalletRepository.js";
import { WalletTransactionRepository } from "#infrastructure/database/repositories/WalletTransactionRepository.js";

export const adminBindings = new ContainerModule(({ bind }) => {
  bindClass(
    bind,
    AdminGetAllAppointmentUseCase,
    PinoLoggerService,
    AppointmentRepository
  );
  bindClass(bind, AdminAppointmentController, AdminGetAllAppointmentUseCase);
  bindClass(
    bind,
    GetAdminDashboardUseCase,
    PinoLoggerService,
    AppointmentRepository,
    MongoDoctorRepository,
    PatientRepository,
    WalletTransactionRepository,
    WalletRepository
  );
  bindClass(bind, AdminDashboardController, GetAdminDashboardUseCase);
  bindClass(
    bind,
    GetAllDoctorUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    ChangeDoctorApprovalStatusUseCase,
    PinoLoggerService,
    MongoDoctorRepository
  );
  bindClass(
    bind,
    GetDoctorUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    S3FileUploadService,
    AppointmentRepository
  );
  bindClass(
    bind,
    ToggleBlockDoctorUseCase,
    PinoLoggerService,
    MongoDoctorRepository
  );
  bindClass(
    bind,
    AdminDoctorController,
    GetAllDoctorUseCase,
    GetDoctorUseCase,
    ChangeDoctorApprovalStatusUseCase,
    ToggleBlockDoctorUseCase
  );
  bindClass(
    bind,
    GetAllPatientsUseCase,
    PinoLoggerService,
    PatientRepository,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    ToggleBlockPatientUseCase,
    PinoLoggerService,
    PatientRepository
  );
  bindClass(
    bind,
    GetPatientUseCase,
    PinoLoggerService,
    PatientRepository,
    AppointmentRepository
  );
  bindClass(
    bind,
    AdminPatientController,
    GetAllPatientsUseCase,
    GetPatientUseCase,
    ToggleBlockPatientUseCase
  );
});
