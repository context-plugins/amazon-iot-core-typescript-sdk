import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpUrlDestinationConfiguration = {
  /** The URL IoT uses to confirm ownership of or access to the topic rule destination URL. */
  confirmationUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpUrlDestinationConfigurationSchema: Schema<HttpUrlDestinationConfiguration> =
  s.object<HttpUrlDestinationConfiguration>(
    {
      confirmationUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );
