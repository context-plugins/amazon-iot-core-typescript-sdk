import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";

export type ListCertificatesByCaResponse = {
  /** The device certificates signed by the specified CA certificate. */
  certificates?: Certificate[];
  /** The marker for the next set of results, or null if there are no additional results. */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCertificatesByCaResponseSchema: Schema<ListCertificatesByCaResponse> =
  s.object<ListCertificatesByCaResponse>(
    {
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      nextMarker: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
