import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommandParameterValueNumberRange = {
  /** The minimum value of a numerical range of a command parameter value. */
  min: string;
  /** The maximum value of a numerical range of a command parameter value. */
  max: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandParameterValueNumberRangeSchema: Schema<CommandParameterValueNumberRange> =
  s.object<CommandParameterValueNumberRange>(
    {
      min: s.string(),
      max: s.string(),
    },
    { additionalProperties: s.json() },
  );
