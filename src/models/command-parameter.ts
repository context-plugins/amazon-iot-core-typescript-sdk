import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commandParameterValueConditionSchema,
  type CommandParameterValueCondition,
} from "./command-parameter-value-condition.js";
import { commandParameterValueSchema, type CommandParameterValue } from "./command-parameter-value.js";
import { typeSchema, type Type } from "./type.js";

export type CommandParameter = {
  /** The name of a specific parameter used in a command and command execution. */
  name: string;
  /** The type of the command parameter. */
  type?: Type;
  value?: CommandParameterValue;
  defaultValue?: CommandParameterValue;
  /**
   * The list of conditions that a command parameter value must satisfy to create a command
   * execution.
   */
  valueConditions?: CommandParameterValueCondition[];
  /** The description of the command parameter. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandParameterSchema: Schema<CommandParameter> = s.object<CommandParameter>(
  {
    name: s.string(),
    type: s.optional(s.lazy(() => typeSchema)),
    value: s.optional(s.lazy(() => commandParameterValueSchema)),
    defaultValue: s.optional(s.lazy(() => commandParameterValueSchema)),
    valueConditions: s.optional(s.array(s.lazy(() => commandParameterValueConditionSchema))),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
