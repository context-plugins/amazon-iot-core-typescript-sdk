import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the end behavior for all job executions after a job reaches the selected endTime. If
 * endTime is not selected when creating the job, then endBehavior does not apply.
 */
export const EndBehavior = {
  StopRollout: "STOP_ROLLOUT",
  Cancel: "CANCEL",
  ForceCancel: "FORCE_CANCEL",
} as const;
export type EndBehavior = (typeof EndBehavior)[keyof typeof EndBehavior] | (string & {});

export const endBehaviorSchema: EnumSchema<EndBehavior> = s.enumOf<EndBehavior>(EndBehavior);
