import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sbomValidationResultSummarySchema,
  type SbomValidationResultSummary,
} from "./sbom-validation-result-summary.js";

export type ListSbomValidationResultsResponse = {
  /**
   * A summary of the validation results for each software bill of materials attached to a software
   * package version.
   */
  validationResultSummaries?: SbomValidationResultSummary[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSbomValidationResultsResponseSchema: Schema<ListSbomValidationResultsResponse> =
  s.object<ListSbomValidationResultsResponse>(
    {
      validationResultSummaries: s.optional(s.array(s.lazy(() => sbomValidationResultSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
