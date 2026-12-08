import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serverCertificateStatusSchema, type ServerCertificateStatus } from "./server-certificate-status.js";

export type ServerCertificateSummary = {
  /** The ARN of the server certificate. */
  serverCertificateArn?: string;
  /** The status of the server certificate. */
  serverCertificateStatus?: ServerCertificateStatus;
  /** Details that explain the status of the server certificate. */
  serverCertificateStatusDetail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverCertificateSummarySchema: Schema<ServerCertificateSummary> =
  s.object<ServerCertificateSummary>(
    {
      serverCertificateArn: s.optional(s.string()),
      serverCertificateStatus: s.optional(s.lazy(() => serverCertificateStatusSchema)),
      serverCertificateStatusDetail: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
