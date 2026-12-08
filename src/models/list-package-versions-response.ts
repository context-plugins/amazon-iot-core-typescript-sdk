import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { packageVersionSummarySchema, type PackageVersionSummary } from "./package-version-summary.js";

export type ListPackageVersionsResponse = {
  /** Lists the package versions associated to the package. */
  packageVersionSummaries?: PackageVersionSummary[];
  /** The token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPackageVersionsResponseSchema: Schema<ListPackageVersionsResponse> =
  s.object<ListPackageVersionsResponse>(
    {
      packageVersionSummaries: s.optional(s.array(s.lazy(() => packageVersionSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
