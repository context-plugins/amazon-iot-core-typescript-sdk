import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abortCriteriaSchema, type AbortCriteria } from "./abort-criteria.js";

export type AbortConfig = {
  /** The list of criteria that determine when and how to abort the job. */
  criteriaList: AbortCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const abortConfigSchema: Schema<AbortConfig> = s.object<AbortConfig>(
  {
    criteriaList: s.array(s.lazy(() => abortCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
