import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTCacertificatesApiSchema,
  type StatusAwsIoTCacertificatesApi,
} from "./status-aws-io-tcacertificates-api.js";

export type CaCertificate = {
  /** The ARN of the CA certificate. */
  certificateArn?: string;
  /** The ID of the CA certificate. */
  certificateId?: string;
  /**
   * The status of the CA certificate. The status value REGISTER_INACTIVE is deprecated and should
   * not be used.
   */
  status?: StatusAwsIoTCacertificatesApi;
  /** The date the CA certificate was created. */
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caCertificateSchema: Schema<CaCertificate> = s.object<CaCertificate>(
  {
    certificateArn: s.optional(s.string()),
    certificateId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsIoTCacertificatesApiSchema)),
    creationDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
