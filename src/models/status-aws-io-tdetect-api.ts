import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a mitigation action. */
export const StatusAwsIoTDetectApi = {
  InProgress: "IN_PROGRESS",
  Successful: "SUCCESSFUL",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type StatusAwsIoTDetectApi =
  | (typeof StatusAwsIoTDetectApi)[keyof typeof StatusAwsIoTDetectApi]
  | (string & {});

export const statusAwsIoTDetectApiSchema: EnumSchema<StatusAwsIoTDetectApi> =
  s.enumOf<StatusAwsIoTDetectApi>(StatusAwsIoTDetectApi);
