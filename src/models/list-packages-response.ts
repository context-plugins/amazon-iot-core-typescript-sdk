import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packageSummarySchema, type PackageSummary } from "./package-summary.js";

export type ListPackagesResponse = {
  /** The software package summary. */
  packageSummaries?: PackageSummary[];
  /** The token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPackagesResponseSchema: Schema<ListPackagesResponse> = s.object<ListPackagesResponse>(
  {
    packageSummaries: s.optional(s.array(s.lazy(() => packageSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
