import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the
 * things specified as targets have completed the update (SNAPSHOT). If continuous, the update may
 * also be run on a thing when a change is detected in a target. For example, an update will run on
 * a thing when the thing is added to a target group, even after the update was completed by all
 * things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.
 */
export const TargetSelectionOtaUpdatesRequest = {
  Continuous: "CONTINUOUS",
  Snapshot: "SNAPSHOT",
} as const;
export type TargetSelectionOtaUpdatesRequest =
  | (typeof TargetSelectionOtaUpdatesRequest)[keyof typeof TargetSelectionOtaUpdatesRequest]
  | (string & {});

export const targetSelectionOtaUpdatesRequestSchema: EnumSchema<TargetSelectionOtaUpdatesRequest> =
  s.enumOf<TargetSelectionOtaUpdatesRequest>(TargetSelectionOtaUpdatesRequest);
