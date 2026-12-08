import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caCertificateSchema, type CaCertificate } from "./ca-certificate.js";

export type ListCaCertificatesResponse = {
  /** The CA certificates registered in your Amazon Web Services account. */
  certificates?: CaCertificate[];
  /** The current position within the list of CA certificates. */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCaCertificatesResponseSchema: Schema<ListCaCertificatesResponse> =
  s.object<ListCaCertificatesResponse>(
    {
      certificates: s.optional(s.array(s.lazy(() => caCertificateSchema))),
      nextMarker: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
