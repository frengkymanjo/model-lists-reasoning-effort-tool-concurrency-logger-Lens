import { LensClient } from "@anvia/lens";

export const lens = new LensClient({
  serviceName: "belajar-lens",
  environment: "local",
});

export const tracing = lens.observer({
  captureMode: "full",
  redactInputs: true,
  redactOutputs: true,
});
