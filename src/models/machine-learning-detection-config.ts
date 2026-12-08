import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { confidenceLevelSchema, type ConfidenceLevel } from "./confidence-level.js";

export type MachineLearningDetectionConfig = {
  /** The sensitivity of anomalous behavior evaluation. Can be Low, Medium, or High. */
  confidenceLevel: ConfidenceLevel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const machineLearningDetectionConfigSchema: Schema<MachineLearningDetectionConfig> =
  s.object<MachineLearningDetectionConfig>(
    {
      confidenceLevel: confidenceLevelSchema,
    },
    { additionalProperties: s.json() },
  );
