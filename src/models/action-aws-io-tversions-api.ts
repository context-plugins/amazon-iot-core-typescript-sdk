import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status that the package version should be assigned. For more information, see Package version
 * lifecycle.
 */
export const ActionAwsIoTVersionsApi = {
  Publish: "PUBLISH",
  Deprecate: "DEPRECATE",
} as const;
export type ActionAwsIoTVersionsApi =
  | (typeof ActionAwsIoTVersionsApi)[keyof typeof ActionAwsIoTVersionsApi]
  | (string & {});

export const actionAwsIoTVersionsApiSchema: EnumSchema<ActionAwsIoTVersionsApi> =
  s.enumOf<ActionAwsIoTVersionsApi>(ActionAwsIoTVersionsApi);
