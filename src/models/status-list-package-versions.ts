import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListPackageVersions = {
  Draft: "DRAFT",
  Published: "PUBLISHED",
  Deprecated: "DEPRECATED",
} as const;
export type StatusListPackageVersions =
  | (typeof StatusListPackageVersions)[keyof typeof StatusListPackageVersions]
  | (string & {});

export const statusListPackageVersionsSchema: EnumSchema<StatusListPackageVersions> =
  s.enumOf<StatusListPackageVersions>(StatusListPackageVersions);
