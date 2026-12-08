import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PackagesRequestUpdatePackage = {
  /** The package description. */
  description?: string;
  /**
   * The name of the default package version. Note: You cannot name a defaultVersion and set
   * unsetDefaultVersion equal to true at the same time.
   */
  defaultVersionName?: string;
  /**
   * Indicates whether you want to remove the named default package version from the software
   * package. Set as true to remove the default package version. Note: You cannot name a
   * defaultVersion and set unsetDefaultVersion equal to true at the same time.
   */
  unsetDefaultVersion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesRequestUpdatePackageSchema: Schema<PackagesRequestUpdatePackage> =
  s.object<PackagesRequestUpdatePackage>(
    {
      description: s.optional(s.string()),
      defaultVersionName: s.optional(s.string()),
      unsetDefaultVersion: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
