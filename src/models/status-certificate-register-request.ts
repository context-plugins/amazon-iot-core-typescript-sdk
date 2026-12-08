import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the register certificate request. Valid values that you can use include ACTIVE,
 * INACTIVE, and REVOKED.
 */
export const StatusCertificateRegisterRequest = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Revoked: "REVOKED",
  PendingTransfer: "PENDING_TRANSFER",
  RegisterInactive: "REGISTER_INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type StatusCertificateRegisterRequest =
  | (typeof StatusCertificateRegisterRequest)[keyof typeof StatusCertificateRegisterRequest]
  | (string & {});

export const statusCertificateRegisterRequestSchema: EnumSchema<StatusCertificateRegisterRequest> =
  s.enumOf<StatusCertificateRegisterRequest>(StatusCertificateRegisterRequest);
