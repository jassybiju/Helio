import { connectDB } from "#config/mongo.config.js";
import { isFeatureEnabled } from "#config/features.config.js";
import { app } from "./app.js";
import { container } from "./di/container.js";
import { EMAIL_WORKER, HTTP_SERVER, REDIS_CLIENT } from "./di/identifiers.js";
import http from "http";
import { SocketServer } from "#infrastructure/socket/SocketServer.js";

const PORT = Number(process.env.PORT || 5000);
const startServer = async () => {
  try {
    console.log("🚀 SERVER STARTED PID:", process.pid);
    await container.get(REDIS_CLIENT).connect();
    console.log("Redis connected");
    await connectDB();
    const server = http.createServer(app);
    container.bind(HTTP_SERVER).toConstantValue(server);
    container.get(SocketServer).initialize();

    if (
      isFeatureEnabled("EMAIL_ENABLED") &&
      isFeatureEnabled("EMAIL_WORKER_INLINE_ENABLED")
    ) {
      const worker = container.get(EMAIL_WORKER);
      worker.once("ready", () => console.log("Inline email worker ready"));

      const stopWorker = () => {
        server.close();
        void worker.close().then(
          () => process.exit(0),
          () => process.exit(1)
        );
      };
      process.once("SIGTERM", stopWorker);
      process.once("SIGINT", stopWorker);
    }

    server.listen(PORT, "0.0.0.0", () => {
      console.log(`Listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed", error);
    process.exit(1);
  }
};

startServer();
