import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MaintenanceWindow = {
  /** Displays the start time of the next maintenance window. */
  startTime: string;
  /** Displays the duration of the next maintenance window. */
  durationInMinutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maintenanceWindowSchema: Schema<MaintenanceWindow> = s.object<MaintenanceWindow>(
  {
    startTime: s.string(),
    durationInMinutes: s.int(),
  },
  { additionalProperties: s.json() },
);
