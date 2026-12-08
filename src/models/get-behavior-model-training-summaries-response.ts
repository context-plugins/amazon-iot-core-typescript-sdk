import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  behaviorModelTrainingSummarySchema,
  type BehaviorModelTrainingSummary,
} from "./behavior-model-training-summary.js";

export type GetBehaviorModelTrainingSummariesResponse = {
  /** A list of all ML Detect behaviors and their model status for a given Security Profile. */
  summaries?: BehaviorModelTrainingSummary[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBehaviorModelTrainingSummariesResponseSchema: Schema<GetBehaviorModelTrainingSummariesResponse> =
  s.object<GetBehaviorModelTrainingSummariesResponse>(
    {
      summaries: s.optional(s.array(s.lazy(() => behaviorModelTrainingSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
