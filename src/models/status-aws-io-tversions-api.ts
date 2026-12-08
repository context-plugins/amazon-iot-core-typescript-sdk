import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the package version. For more information, see Package version lifecycle. */
export const StatusAwsIoTVersionsApi = {
  Draft: "DRAFT",
  Published: "PUBLISHED",
  Deprecated: "DEPRECATED",
} as const;
export type StatusAwsIoTVersionsApi =
  | (typeof StatusAwsIoTVersionsApi)[keyof typeof StatusAwsIoTVersionsApi]
  | (string & {});

export const statusAwsIoTVersionsApiSchema: EnumSchema<StatusAwsIoTVersionsApi> =
  s.enumOf<StatusAwsIoTVersionsApi>(StatusAwsIoTVersionsApi);
