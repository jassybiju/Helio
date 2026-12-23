import { Container } from "inversify";
import { adminBindings } from "./admin.bindings.js";
import { aiBindings } from "./ai.bindings.js";
import { authBindings } from "./auth.bindings.js";
import { coreBindings } from "./core.bindings.js";
import { doctorBindings } from "./doctor.bindings.js";
import { httpBindings } from "./http.bindings.js";
import { patientBindings } from "./patient.bindings.js";
import { socketBindings } from "./socket.bindings.js";

export function createContainer(): Container {
  const container = new Container({ defaultScope: "Singleton" });

  container.load(
    coreBindings,
    authBindings,
    adminBindings,
    doctorBindings,
    patientBindings,
    httpBindings,
    socketBindings,
    aiBindings
  );

  return container;
}

export const container = createContainer();
