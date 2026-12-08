import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpUrlDestinationProperties = {
  /** The URL used to confirm the HTTP topic rule destination URL. */
  confirmationUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpUrlDestinationPropertiesSchema: Schema<HttpUrlDestinationProperties> =
  s.object<HttpUrlDestinationProperties>(
    {
      confirmationUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
