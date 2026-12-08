import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retryCriteriaSchema, type RetryCriteria } from "./retry-criteria.js";

export type JobExecutionsRetryConfig = {
  /**
   * The list of criteria that determines how many retries are allowed for each failure type for a
   * job.
   */
  criteriaList: RetryCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobExecutionsRetryConfigSchema: Schema<JobExecutionsRetryConfig> =
  s.object<JobExecutionsRetryConfig>(
    {
      criteriaList: s.array(s.lazy(() => retryCriteriaSchema)),
    },
    { additionalProperties: s.json() },
  );
