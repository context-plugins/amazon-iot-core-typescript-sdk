import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";

export type ListCertificatesResponse = {
  /** The descriptions of the certificates. */
  certificates?: Certificate[];
  /** The marker for the next set of results, or null if there are no additional results. */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCertificatesResponseSchema: Schema<ListCertificatesResponse> =
  s.object<ListCertificatesResponse>(
    {
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      nextMarker: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
