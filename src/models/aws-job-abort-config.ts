import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsJobAbortCriteriaSchema, type AwsJobAbortCriteria } from "./aws-job-abort-criteria.js";

export type AwsJobAbortConfig = {
  /** The list of criteria that determine when and how to abort the job. */
  abortCriteriaList: AwsJobAbortCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsJobAbortConfigSchema: Schema<AwsJobAbortConfig> = s.object<AwsJobAbortConfig>(
  {
    abortCriteriaList: s.array(s.lazy(() => awsJobAbortCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
