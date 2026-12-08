import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of value in Expression. */
export const ExpressionType = {
  RuleName: "RuleName",
  MqttTopic: "MqttTopic",
} as const;
export type ExpressionType = (typeof ExpressionType)[keyof typeof ExpressionType] | (string & {});

export const expressionTypeSchema: EnumSchema<ExpressionType> = s.enumOf<ExpressionType>(ExpressionType);
