import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerSummarySchema, type AuthorizerSummary } from "./authorizer-summary.js";

export type ListAuthorizersResponse = {
  /** The authorizers. */
  authorizers?: AuthorizerSummary[];
  /** A marker used to get the next set of results. */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAuthorizersResponseSchema: Schema<ListAuthorizersResponse> =
  s.object<ListAuthorizersResponse>(
    {
      authorizers: s.optional(s.array(s.lazy(() => authorizerSummarySchema))),
      nextMarker: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
