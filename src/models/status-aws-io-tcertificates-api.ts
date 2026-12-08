import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the certificate. The status value REGISTER_INACTIVE is deprecated and should not be
 * used.
 */
export const StatusAwsIoTCertificatesApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Revoked: "REVOKED",
  PendingTransfer: "PENDING_TRANSFER",
  RegisterInactive: "REGISTER_INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type StatusAwsIoTCertificatesApi =
  | (typeof StatusAwsIoTCertificatesApi)[keyof typeof StatusAwsIoTCertificatesApi]
  | (string & {});

export const statusAwsIoTCertificatesApiSchema: EnumSchema<StatusAwsIoTCertificatesApi> =
  s.enumOf<StatusAwsIoTCertificatesApi>(StatusAwsIoTCertificatesApi);
