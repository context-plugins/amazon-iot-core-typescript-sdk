import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the OTA update will continue to run (CONTINUOUS), or will be complete after all
 * those things specified as targets have completed the OTA update (SNAPSHOT). If continuous, the
 * OTA update may also be run on a thing when a change is detected in a target. For example, an OTA
 * update will run on a thing when the thing is added to a target group, even after the OTA update
 * was completed by all things originally in the group.
 */
export const TargetSelectionAwsIoTOtaUpdatesApi = {
  Continuous: "CONTINUOUS",
  Snapshot: "SNAPSHOT",
} as const;
export type TargetSelectionAwsIoTOtaUpdatesApi =
  | (typeof TargetSelectionAwsIoTOtaUpdatesApi)[keyof typeof TargetSelectionAwsIoTOtaUpdatesApi]
  | (string & {});

export const targetSelectionAwsIoTOtaUpdatesApiSchema: EnumSchema<TargetSelectionAwsIoTOtaUpdatesApi> =
  s.enumOf<TargetSelectionAwsIoTOtaUpdatesApi>(TargetSelectionAwsIoTOtaUpdatesApi);
