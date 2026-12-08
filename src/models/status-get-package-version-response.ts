import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status associated to the package version. For more information, see Package version
 * lifecycle.
 */
export const StatusGetPackageVersionResponse = {
  Draft: "DRAFT",
  Published: "PUBLISHED",
  Deprecated: "DEPRECATED",
} as const;
export type StatusGetPackageVersionResponse =
  | (typeof StatusGetPackageVersionResponse)[keyof typeof StatusGetPackageVersionResponse]
  | (string & {});

export const statusGetPackageVersionResponseSchema: EnumSchema<StatusGetPackageVersionResponse> =
  s.enumOf<StatusGetPackageVersionResponse>(StatusGetPackageVersionResponse);
