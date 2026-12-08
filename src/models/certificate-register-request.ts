import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTCertificateApiSchema,
  type StatusAwsIoTCertificateApi,
} from "./status-aws-io-tcertificate-api.js";

export type CertificateRegisterRequest = {
  /** The certificate data, in PEM format. */
  certificatePem: string;
  /** The CA certificate used to sign the device certificate being registered. */
  caCertificatePem?: string;
  /**
   * The status of the register certificate request. Valid values that you can use include ACTIVE,
   * INACTIVE, and REVOKED.
   */
  status?: StatusAwsIoTCertificateApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateRegisterRequestSchema: Schema<CertificateRegisterRequest> =
  s.object<CertificateRegisterRequest>(
    {
      certificatePem: s.string(),
      caCertificatePem: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsIoTCertificateApiSchema)),
    },
    { additionalProperties: s.json() },
  );
