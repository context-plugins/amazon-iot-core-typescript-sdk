import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commandParameterValueComparisonOperandSchema,
  type CommandParameterValueComparisonOperand,
} from "./command-parameter-value-comparison-operand.js";
import {
  comparisonOperatorAwsIoTCommandsApiSchema,
  type ComparisonOperatorAwsIoTCommandsApi,
} from "./comparison-operator-aws-io-tcommands-api.js";

export type CommandParameterValueCondition = {
  /**
   * The comparison operator for the command parameter. IN_RANGE, and NOT_IN_RANGE operators include
   * boundary values.
   */
  comparisonOperator: ComparisonOperatorAwsIoTCommandsApi;
  operand: CommandParameterValueComparisonOperand;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandParameterValueConditionSchema: Schema<CommandParameterValueCondition> =
  s.object<CommandParameterValueCondition>(
    {
      comparisonOperator: comparisonOperatorAwsIoTCommandsApiSchema,
      operand: commandParameterValueComparisonOperandSchema,
    },
    { additionalProperties: s.json() },
  );
