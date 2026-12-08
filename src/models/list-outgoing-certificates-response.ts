import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outgoingCertificateSchema, type OutgoingCertificate } from "./outgoing-certificate.js";

export type ListOutgoingCertificatesResponse = {
  /** The certificates that are being transferred but not yet accepted. */
  outgoingCertificates?: OutgoingCertificate[];
  /** The marker for the next set of results. */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOutgoingCertificatesResponseSchema: Schema<ListOutgoingCertificatesResponse> =
  s.object<ListOutgoingCertificatesResponse>(
    {
      outgoingCertificates: s.optional(s.array(s.lazy(() => outgoingCertificateSchema))),
      nextMarker: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
