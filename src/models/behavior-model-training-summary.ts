import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelStatusSchema, type ModelStatus } from "./model-status.js";

export type BehaviorModelTrainingSummary = {
  /** The name of the security profile. */
  securityProfileName?: string;
  /** The name of the behavior. */
  behaviorName?: string;
  /** The date a training model started collecting data. */
  trainingDataCollectionStartDate?: Date;
  /** The status of the behavior model. */
  modelStatus?: ModelStatus;
  /** The percentage of datapoints collected. */
  datapointsCollectionPercentage?: number;
  /** The date the model was last refreshed. */
  lastModelRefreshDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const behaviorModelTrainingSummarySchema: Schema<BehaviorModelTrainingSummary> =
  s.object<BehaviorModelTrainingSummary>(
    {
      securityProfileName: s.optional(s.string()),
      behaviorName: s.optional(s.string()),
      trainingDataCollectionStartDate: s.optional(s.dateTime()),
      modelStatus: s.optional(s.lazy(() => modelStatusSchema)),
      datapointsCollectionPercentage: s.optional(s.float64()),
      lastModelRefreshDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
