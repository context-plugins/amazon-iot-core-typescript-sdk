import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sidewalk device status notification. */
export const EventAwsIoTOperationsApi = {
  Discovered: "discovered",
  Lost: "lost",
  Ack: "ack",
  Nack: "nack",
  Passthrough: "passthrough",
} as const;
export type EventAwsIoTOperationsApi =
  | (typeof EventAwsIoTOperationsApi)[keyof typeof EventAwsIoTOperationsApi]
  | (string & {});

export const eventAwsIoTOperationsApiSchema: EnumSchema<EventAwsIoTOperationsApi> =
  s.enumOf<EventAwsIoTOperationsApi>(EventAwsIoTOperationsApi);
