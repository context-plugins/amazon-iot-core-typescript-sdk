import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPackageResponse = {
  /** The name of the software package. */
  packageName?: string;
  /** The ARN for the package. */
  packageArn?: string;
  /** The package description. */
  description?: string;
  /** The name of the default package version. */
  defaultVersionName?: string;
  /** The date the package was created. */
  creationDate?: Date;
  /** The date when the package was last updated. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPackageResponseSchema: Schema<GetPackageResponse> = s.object<GetPackageResponse>(
  {
    packageName: s.optional(s.string()),
    packageArn: s.optional(s.string()),
    description: s.optional(s.string()),
    defaultVersionName: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
