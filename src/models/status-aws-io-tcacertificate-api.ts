import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a CA certificate. */
export const StatusAwsIoTCacertificateApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAwsIoTCacertificateApi =
  | (typeof StatusAwsIoTCacertificateApi)[keyof typeof StatusAwsIoTCacertificateApi]
  | (string & {});

export const statusAwsIoTCacertificateApiSchema: EnumSchema<StatusAwsIoTCacertificateApi> =
  s.enumOf<StatusAwsIoTCacertificateApi>(StatusAwsIoTCacertificateApi);
