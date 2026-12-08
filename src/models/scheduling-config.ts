import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endBehaviorSchema, type EndBehavior } from "./end-behavior.js";
import { maintenanceWindowSchema, type MaintenanceWindow } from "./maintenance-window.js";

export type SchedulingConfig = {
  /**
   * The time a job will begin rollout of the job document to all devices in the target group for a
   * job. The startTime can be scheduled up to a year in advance and must be scheduled a minimum of
   * thirty minutes from the current time. The date and time format for the startTime is YYYY-MM-DD
   * for the date and HH:MM for the time. For more information on the syntax for startTime when
   * using an API command or the Command Line Interface, see Timestamp.
   */
  startTime?: string;
  /**
   * The time a job will stop rollout of the job document to all devices in the target group for a
   * job. The endTime must take place no later than two years from the current time and be scheduled
   * a minimum of thirty minutes from the current time. The minimum duration between startTime and
   * endTime is thirty minutes. The maximum duration between startTime and endTime is two years. The
   * date and time format for the endTime is YYYY-MM-DD for the date and HH:MM for the time. For
   * more information on the syntax for endTime when using an API command or the Command Line
   * Interface, see Timestamp.
   */
  endTime?: string;
  /**
   * Specifies the end behavior for all job executions after a job reaches the selected endTime. If
   * endTime is not selected when creating the job, then endBehavior does not apply.
   */
  endBehavior?: EndBehavior;
  /**
   * An optional configuration within the SchedulingConfig to setup a recurring maintenance window
   * with a predetermined start time and duration for the rollout of a job document to all devices
   * in a target group for a job.
   */
  maintenanceWindows?: MaintenanceWindow[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schedulingConfigSchema: Schema<SchedulingConfig> = s.object<SchedulingConfig>(
  {
    startTime: s.optional(s.string()),
    endTime: s.optional(s.string()),
    endBehavior: s.optional(s.lazy(() => endBehaviorSchema)),
    maintenanceWindows: s.optional(s.array(s.lazy(() => maintenanceWindowSchema))),
  },
  { additionalProperties: s.json() },
);
