import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpUrlDestinationSummary = {
  /** The URL used to confirm ownership of or access to the HTTP topic rule destination URL. */
  confirmationUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpUrlDestinationSummarySchema: Schema<HttpUrlDestinationSummary> =
  s.object<HttpUrlDestinationSummary>(
    {
      confirmationUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
