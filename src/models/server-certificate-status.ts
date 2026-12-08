import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the server certificate. */
export const ServerCertificateStatus = {
  Invalid: "INVALID",
  Valid: "VALID",
} as const;
export type ServerCertificateStatus =
  | (typeof ServerCertificateStatus)[keyof typeof ServerCertificateStatus]
  | (string & {});

export const serverCertificateStatusSchema: EnumSchema<ServerCertificateStatus> =
  s.enumOf<ServerCertificateStatus>(ServerCertificateStatus);
