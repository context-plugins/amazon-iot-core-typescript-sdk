import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BehaviorCriteriaType = {
  Static: "STATIC",
  Statistical: "STATISTICAL",
  MachineLearning: "MACHINE_LEARNING",
} as const;
export type BehaviorCriteriaType =
  | (typeof BehaviorCriteriaType)[keyof typeof BehaviorCriteriaType]
  | (string & {});

export const behaviorCriteriaTypeSchema: EnumSchema<BehaviorCriteriaType> =
  s.enumOf<BehaviorCriteriaType>(BehaviorCriteriaType);
