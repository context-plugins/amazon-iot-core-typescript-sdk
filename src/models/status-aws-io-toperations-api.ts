import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The connection status of the tunnel. Valid values are CONNECTED and DISCONNECTED. */
export const StatusAwsIoTOperationsApi = {
  Connected: "CONNECTED",
  Disconnected: "DISCONNECTED",
} as const;
export type StatusAwsIoTOperationsApi =
  | (typeof StatusAwsIoTOperationsApi)[keyof typeof StatusAwsIoTOperationsApi]
  | (string & {});

export const statusAwsIoTOperationsApiSchema: EnumSchema<StatusAwsIoTOperationsApi> =
  s.enumOf<StatusAwsIoTOperationsApi>(StatusAwsIoTOperationsApi);
