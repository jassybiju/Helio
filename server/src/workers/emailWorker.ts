import { container } from "../di/container.js";
import { EMAIL_WORKER } from "../di/identifiers.js";

const worker = container.get(EMAIL_WORKER);
worker.once("ready", () => console.log("Email worker ready"));

const stopWorker = () => {
  void worker.close().then(
    () => process.exit(0),
    () => process.exit(1)
  );
};
process.once("SIGTERM", stopWorker);
process.once("SIGINT", stopWorker);
