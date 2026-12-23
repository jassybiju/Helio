import { CreateAdminUseCase } from "#application/use-cases/admin/auth/CreateAdminUseCase.js";
import { connectDB } from "#config/mongo.config.js";
import { PinoLoggerService } from "#infrastructure/services/PinoLoggerService.js";
import { container } from "../di/container.js";

await connectDB();

await container.get(CreateAdminUseCase).execute("admin@email.com", "secret");

container.get(PinoLoggerService).info("CREATED ADMIN");
