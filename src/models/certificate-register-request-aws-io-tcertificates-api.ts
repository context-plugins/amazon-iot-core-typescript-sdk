import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCertificateRegisterRequestSchema,
  type StatusCertificateRegisterRequest,
} from "./status-certificate-register-request.js";

export type CertificateRegisterRequestAwsIoTCertificatesApi = {
  /** The certificate data, in PEM format. */
  certificatePem: string;
  /** The CA certificate used to sign the device certificate being registered. */
  caCertificatePem?: string;
  /**
   * The status of the register certificate request. Valid values that you can use include ACTIVE,
   * INACTIVE, and REVOKED.
   */
  status?: StatusCertificateRegisterRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateRegisterRequestAwsIoTCertificatesApiSchema: Schema<CertificateRegisterRequestAwsIoTCertificatesApi> =
  s.object<CertificateRegisterRequestAwsIoTCertificatesApi>(
    {
      certificatePem: s.string(),
      caCertificatePem: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusCertificateRegisterRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
