import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the CA certificate. The status value REGISTER_INACTIVE is deprecated and should not
 * be used.
 */
export const StatusAwsIoTCacertificatesApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAwsIoTCacertificatesApi =
  | (typeof StatusAwsIoTCacertificatesApi)[keyof typeof StatusAwsIoTCacertificatesApi]
  | (string & {});

export const statusAwsIoTCacertificatesApiSchema: EnumSchema<StatusAwsIoTCacertificatesApi> =
  s.enumOf<StatusAwsIoTCacertificatesApi>(StatusAwsIoTCacertificatesApi);
