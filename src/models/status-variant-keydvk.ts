import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusVariantKeydvk = {
  Queued: "QUEUED",
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  TimedOut: "TIMED_OUT",
  Rejected: "REJECTED",
  Removed: "REMOVED",
  Canceled: "CANCELED",
} as const;
export type StatusVariantKeydvk =
  | (typeof StatusVariantKeydvk)[keyof typeof StatusVariantKeydvk]
  | (string & {});

export const statusVariantKeydvkSchema: EnumSchema<StatusVariantKeydvk> =
  s.enumOf<StatusVariantKeydvk>(StatusVariantKeydvk);
