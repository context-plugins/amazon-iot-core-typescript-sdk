import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCertificateRegisterNoCaRequestSchema,
  type StatusCertificateRegisterNoCaRequest,
} from "./status-certificate-register-no-ca-request.js";

export type CertificateRegisterNoCaRequest = {
  /** The certificate data, in PEM format. */
  certificatePem: string;
  /** The status of the register certificate request. */
  status?: StatusCertificateRegisterNoCaRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateRegisterNoCaRequestSchema: Schema<CertificateRegisterNoCaRequest> =
  s.object<CertificateRegisterNoCaRequest>(
    {
      certificatePem: s.string(),
      status: s.optional(s.lazy(() => statusCertificateRegisterNoCaRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
