import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TaskStatusVariantCkopnp = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
} as const;
export type TaskStatusVariantCkopnp =
  | (typeof TaskStatusVariantCkopnp)[keyof typeof TaskStatusVariantCkopnp]
  | (string & {});

export const taskStatusVariantCkopnpSchema: EnumSchema<TaskStatusVariantCkopnp> =
  s.enumOf<TaskStatusVariantCkopnp>(TaskStatusVariantCkopnp);
