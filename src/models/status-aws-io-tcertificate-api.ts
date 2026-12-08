import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the register certificate request. Valid values that you can use include ACTIVE,
 * INACTIVE, and REVOKED.
 */
export const StatusAwsIoTCertificateApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Revoked: "REVOKED",
  PendingTransfer: "PENDING_TRANSFER",
  RegisterInactive: "REGISTER_INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type StatusAwsIoTCertificateApi =
  | (typeof StatusAwsIoTCertificateApi)[keyof typeof StatusAwsIoTCertificateApi]
  | (string & {});

export const statusAwsIoTCertificateApiSchema: EnumSchema<StatusAwsIoTCertificateApi> =
  s.enumOf<StatusAwsIoTCertificateApi>(StatusAwsIoTCertificateApi);
