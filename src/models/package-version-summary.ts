import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTVersionsApiSchema,
  type StatusAwsIoTVersionsApi,
} from "./status-aws-io-tversions-api.js";

export type PackageVersionSummary = {
  /** The name of the associated software package. */
  packageName?: string;
  /** The name of the target package version. */
  versionName?: string;
  /** The status of the package version. For more information, see Package version lifecycle. */
  status?: StatusAwsIoTVersionsApi;
  /** The date that the package version was created. */
  creationDate?: Date;
  /** The date that the package version was last updated. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageVersionSummarySchema: Schema<PackageVersionSummary> = s.object<PackageVersionSummary>(
  {
    packageName: s.optional(s.string()),
    versionName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsIoTVersionsApiSchema)),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
