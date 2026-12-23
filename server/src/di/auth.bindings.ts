import { ContainerModule } from "inversify";
import { bindClass } from "./bindClass.js";
import { AdminAuthController } from "../presentation/http/controllers/admin/auth.controller.js";
import { AdminGetMeHandler } from "#application/use-cases/auth/get-me/AdminGetMeHandler.js";
import { AdminRepository } from "#infrastructure/database/repositories/AdminRepository.js";
import { AuthController } from "../presentation/http/controllers/auth.controller.js";
import { BcryptPasswordService } from "#infrastructure/services/BcryptPasswordService.js";
import { BullMQMessageQueue } from "#infrastructure/services/BullMQMessageQueue.js";
import { CryptoRefreshTokenService } from "#infrastructure/services/CryptoRefreshTokenService.js";
import { DoctorAuthController } from "../presentation/http/controllers/doctor/auth.controller.js";
import { DoctorGetMeHandler } from "#application/use-cases/auth/get-me/DoctorGetMeHandler.js";
import { DoctorValidator } from "#application/validators/DoctorValidator.js";
import { EmailService } from "#infrastructure/services/EmailService.js";
import { ForgetPasswordUseCase } from "#application/use-cases/auth/ForgetPasswordUseCase.js";
import { GetMeUseCase } from "#application/use-cases/auth/get-me/GetMeUseCase.js";
import { GoogleAuthService } from "#infrastructure/services/GoogleAuthService.js";
import { GoogleLoginUseCase } from "#application/use-cases/auth/googleLogin/GoogleLoginUseCase.js";
import { JWTAccessTokenService } from "#infrastructure/services/JWTAccessTokenService.js";
import { LoginAdminUseCase } from "#application/use-cases/admin/auth/LoginAdminUseCase.js";
import { LoginDoctorUseCase } from "#application/use-cases/doctor/auth/LoginDoctorUseCase.js";
import { LoginPatientUseCase } from "#application/use-cases/patient/auth/LoginPatientUseCase.js";
import { LogoutUseCase } from "#application/use-cases/auth/logout/LogoutUseCase.js";
import { MongoDoctorRepository } from "#infrastructure/database/repositories/MongoDoctorRepository.js";
import { NanoidGenerator } from "#infrastructure/services/NanoidGenerator.js";
import { OTPService } from "#infrastructure/services/OTPService.js";
import { PatientAuthController } from "../presentation/http/controllers/patient/auth.controller.js";
import { PatientGetMeHandler } from "#application/use-cases/auth/get-me/PatientGetMeHandler.js";
import { PatientRepository } from "#infrastructure/database/repositories/MongoPatientRepository.js";
import { PatientValidator } from "#application/validators/PatientValidator.js";
import { PinoLoggerService } from "#infrastructure/services/PinoLoggerService.js";
import { RedisOTPRepository } from "#infrastructure/database/repositories/RedisOTPRepository.js";
import { RedisResetTokenService } from "#infrastructure/services/RedisResetTokenService.js";
import { RedisSessionRepository } from "#infrastructure/database/repositories/RedisSessionRepository.js";
import { RefreshTokenUseCase } from "#application/use-cases/auth/refreshToken/RefreshTokenUseCase.js";
import { RegisterDoctorUseCase } from "#application/use-cases/doctor/auth/RegisterDoctorUseCase.js";
import { RegisterPatientUseCase } from "#application/use-cases/patient/auth/RegisterPatientUseCase.js";
import { ResendOTPUseCase } from "#application/use-cases/auth/ResendOTPUseCase.js";
import { ResetPasswordUseCase } from "#application/use-cases/auth/ResetPasswordUseCase.js";
import { ProfilePictureStorage } from "#infrastructure/services/ProfilePictureStorage.js";
import { S3FileUploadService } from "#infrastructure/services/S3FileUploadService.js";
import { VerifyOTPUseCase } from "#application/use-cases/auth/VerifyOTPUseCase.js";
import { WalletRepository } from "#infrastructure/database/repositories/WalletRepository.js";

export const authBindings = new ContainerModule(({ bind }) => {
  bindClass(
    bind,
    LoginAdminUseCase,
    PinoLoggerService,
    JWTAccessTokenService,
    CryptoRefreshTokenService,
    AdminRepository,
    BcryptPasswordService,
    RedisSessionRepository
  );
  bindClass(bind, AdminAuthController, LoginAdminUseCase);
  bindClass(
    bind,
    DoctorGetMeHandler,
    MongoDoctorRepository,
    ProfilePictureStorage
  );
  bindClass(
    bind,
    PatientGetMeHandler,
    PatientRepository,
    ProfilePictureStorage
  );
  bindClass(bind, AdminGetMeHandler, AdminRepository);
  bindClass(
    bind,
    RefreshTokenUseCase,
    PinoLoggerService,
    RedisSessionRepository,
    CryptoRefreshTokenService,
    JWTAccessTokenService
  );
  bindClass(
    bind,
    LogoutUseCase,
    PinoLoggerService,
    CryptoRefreshTokenService,
    RedisSessionRepository
  );
  bindClass(
    bind,
    AuthController,
    GetMeUseCase,
    RefreshTokenUseCase,
    LogoutUseCase
  );
  bindClass(
    bind,
    RegisterDoctorUseCase,
    PinoLoggerService,
    DoctorValidator,
    NanoidGenerator,
    BcryptPasswordService,
    S3FileUploadService,
    MongoDoctorRepository,
    RedisOTPRepository,
    OTPService,
    EmailService
  );
  bindClass(
    bind,
    VerifyOTPUseCase,
    PinoLoggerService,
    RedisOTPRepository,
    PatientRepository,
    MongoDoctorRepository,
    WalletRepository,
    NanoidGenerator
  );
  bindClass(
    bind,
    ResendOTPUseCase,
    PinoLoggerService,
    RedisOTPRepository,
    OTPService,
    BullMQMessageQueue
  );
  bindClass(
    bind,
    LoginDoctorUseCase,
    PinoLoggerService,
    MongoDoctorRepository,
    DoctorValidator,
    JWTAccessTokenService,
    CryptoRefreshTokenService,
    RedisSessionRepository
  );
  bindClass(
    bind,
    ForgetPasswordUseCase,
    PinoLoggerService,
    PatientRepository,
    MongoDoctorRepository,
    RedisResetTokenService,
    BullMQMessageQueue
  );
  bindClass(
    bind,
    ResetPasswordUseCase,
    PinoLoggerService,
    RedisResetTokenService,
    PatientRepository,
    MongoDoctorRepository,
    BcryptPasswordService
  );
  bindClass(
    bind,
    GoogleLoginUseCase,
    PinoLoggerService,
    GoogleAuthService,
    PatientRepository,
    MongoDoctorRepository,
    NanoidGenerator,
    JWTAccessTokenService,
    CryptoRefreshTokenService,
    RedisSessionRepository,
    WalletRepository
  );
  bindClass(
    bind,
    DoctorAuthController,
    RegisterDoctorUseCase,
    VerifyOTPUseCase,
    ResendOTPUseCase,
    LoginDoctorUseCase,
    ForgetPasswordUseCase,
    ResetPasswordUseCase,
    GoogleLoginUseCase,
    PinoLoggerService
  );
  bindClass(
    bind,
    RegisterPatientUseCase,
    PatientValidator,
    PatientRepository,
    BcryptPasswordService,
    NanoidGenerator,
    PinoLoggerService,
    OTPService,
    RedisOTPRepository,
    EmailService
  );
  bindClass(
    bind,
    LoginPatientUseCase,
    PinoLoggerService,
    PatientRepository,
    PatientValidator,
    JWTAccessTokenService,
    CryptoRefreshTokenService,
    RedisSessionRepository
  );
  bindClass(
    bind,
    PatientAuthController,
    RegisterPatientUseCase,
    ResendOTPUseCase,
    VerifyOTPUseCase,
    LoginPatientUseCase,
    ForgetPasswordUseCase,
    ResetPasswordUseCase,
    GoogleLoginUseCase
  );
  bind(GetMeUseCase).toDynamicValue(
    (context) =>
      new GetMeUseCase(context.get(PinoLoggerService), [
        context.get(DoctorGetMeHandler),
        context.get(PatientGetMeHandler),
        context.get(AdminGetMeHandler),
      ])
  );
});
