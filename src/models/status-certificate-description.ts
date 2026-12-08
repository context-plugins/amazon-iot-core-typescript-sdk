import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the certificate. */
export const StatusCertificateDescription = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Revoked: "REVOKED",
  PendingTransfer: "PENDING_TRANSFER",
  RegisterInactive: "REGISTER_INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type StatusCertificateDescription =
  | (typeof StatusCertificateDescription)[keyof typeof StatusCertificateDescription]
  | (string & {});

export const statusCertificateDescriptionSchema: EnumSchema<StatusCertificateDescription> =
  s.enumOf<StatusCertificateDescription>(StatusCertificateDescription);
