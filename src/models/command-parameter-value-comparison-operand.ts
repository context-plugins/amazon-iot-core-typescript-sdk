import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commandParameterValueNumberRangeSchema,
  type CommandParameterValueNumberRange,
} from "./command-parameter-value-number-range.js";

export type CommandParameterValueComparisonOperand = {
  /** An operand of number value type, defined as a string. */
  number?: string;
  /** A List of operands of numerical value type, defined as strings. */
  numbers?: string[];
  /** An operand of string value type. */
  string?: string;
  /** A List of operands of string value type. */
  strings?: string[];
  numberRange?: CommandParameterValueNumberRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandParameterValueComparisonOperandSchema: Schema<CommandParameterValueComparisonOperand> =
  s.object<CommandParameterValueComparisonOperand>(
    {
      number: s.optional(s.string()),
      numbers: s.optional(s.array(s.string())),
      string: s.optional(s.string()),
      strings: s.optional(s.array(s.string())),
      numberRange: s.optional(s.lazy(() => commandParameterValueNumberRangeSchema)),
    },
    { additionalProperties: s.json() },
  );
