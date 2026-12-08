import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the suite run. */
export const StatusSuiteRunInformation = {
  Pass: "PASS",
  Fail: "FAIL",
  Canceled: "CANCELED",
  Pending: "PENDING",
  Running: "RUNNING",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  PassWithWarnings: "PASS_WITH_WARNINGS",
  Error: "ERROR",
} as const;
export type StatusSuiteRunInformation =
  | (typeof StatusSuiteRunInformation)[keyof typeof StatusSuiteRunInformation]
  | (string & {});

export const statusSuiteRunInformationSchema: EnumSchema<StatusSuiteRunInformation> =
  s.enumOf<StatusSuiteRunInformation>(StatusSuiteRunInformation);
