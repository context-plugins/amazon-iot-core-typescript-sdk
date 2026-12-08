import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The mode of the CA. All the device certificates that are registered using this CA will be
 * registered in the same mode as the CA. For more information about certificate mode for device
 * certificates, see certificate mode.
 */
export const CertificateMode = {
  Default: "DEFAULT",
  SniOnly: "SNI_ONLY",
} as const;
export type CertificateMode = (typeof CertificateMode)[keyof typeof CertificateMode] | (string & {});

export const certificateModeSchema: EnumSchema<CertificateMode> = s.enumOf<CertificateMode>(CertificateMode);
