import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the register certificate request. */
export const StatusCertificateRegisterNoCaRequest = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Revoked: "REVOKED",
  PendingTransfer: "PENDING_TRANSFER",
  RegisterInactive: "REGISTER_INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type StatusCertificateRegisterNoCaRequest =
  | (typeof StatusCertificateRegisterNoCaRequest)[keyof typeof StatusCertificateRegisterNoCaRequest]
  | (string & {});

export const statusCertificateRegisterNoCaRequestSchema: EnumSchema<StatusCertificateRegisterNoCaRequest> =
  s.enumOf<StatusCertificateRegisterNoCaRequest>(StatusCertificateRegisterNoCaRequest);
