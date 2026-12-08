import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PackageSummary = {
  /** The name for the target software package. */
  packageName?: string;
  /** The name of the default package version. */
  defaultVersionName?: string;
  /** The date that the package was created. */
  creationDate?: Date;
  /** The date that the package was last updated. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageSummarySchema: Schema<PackageSummary> = s.object<PackageSummary>(
  {
    packageName: s.optional(s.string()),
    defaultVersionName: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
