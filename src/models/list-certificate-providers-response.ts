import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateProviderSummarySchema,
  type CertificateProviderSummary,
} from "./certificate-provider-summary.js";

export type ListCertificateProvidersResponse = {
  /** The list of certificate providers in your Amazon Web Services account. */
  certificateProviders?: CertificateProviderSummary[];
  /** The token for the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCertificateProvidersResponseSchema: Schema<ListCertificateProvidersResponse> =
  s.object<ListCertificateProvidersResponse>(
    {
      certificateProviders: s.optional(s.array(s.lazy(() => certificateProviderSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
