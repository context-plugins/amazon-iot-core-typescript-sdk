import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TargetSelectionListJobs = {
  Continuous: "CONTINUOUS",
  Snapshot: "SNAPSHOT",
} as const;
export type TargetSelectionListJobs =
  | (typeof TargetSelectionListJobs)[keyof typeof TargetSelectionListJobs]
  | (string & {});

export const targetSelectionListJobsSchema: EnumSchema<TargetSelectionListJobs> =
  s.enumOf<TargetSelectionListJobs>(TargetSelectionListJobs);
