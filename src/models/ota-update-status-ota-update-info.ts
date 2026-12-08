import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the OTA update. */
export const OtaUpdateStatusOtaUpdateInfo = {
  CreatePending: "CREATE_PENDING",
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateComplete: "CREATE_COMPLETE",
  CreateFailed: "CREATE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type OtaUpdateStatusOtaUpdateInfo =
  | (typeof OtaUpdateStatusOtaUpdateInfo)[keyof typeof OtaUpdateStatusOtaUpdateInfo]
  | (string & {});

export const otaUpdateStatusOtaUpdateInfoSchema: EnumSchema<OtaUpdateStatusOtaUpdateInfo> =
  s.enumOf<OtaUpdateStatusOtaUpdateInfo>(OtaUpdateStatusOtaUpdateInfo);
