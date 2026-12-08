import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetTypeSchema, type TargetType } from "./target-type.js";

export type LogTarget = {
  /** The target type. */
  targetType: TargetType;
  /** The target name. */
  targetName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logTargetSchema: Schema<LogTarget> = s.object<LogTarget>(
  {
    targetType: targetTypeSchema,
    targetName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
