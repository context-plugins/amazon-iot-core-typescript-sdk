import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OtaUpdateStatusListOtaUpdates = {
  CreatePending: "CREATE_PENDING",
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateComplete: "CREATE_COMPLETE",
  CreateFailed: "CREATE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type OtaUpdateStatusListOtaUpdates =
  | (typeof OtaUpdateStatusListOtaUpdates)[keyof typeof OtaUpdateStatusListOtaUpdates]
  | (string & {});

export const otaUpdateStatusListOtaUpdatesSchema: EnumSchema<OtaUpdateStatusListOtaUpdates> =
  s.enumOf<OtaUpdateStatusListOtaUpdates>(OtaUpdateStatusListOtaUpdates);
