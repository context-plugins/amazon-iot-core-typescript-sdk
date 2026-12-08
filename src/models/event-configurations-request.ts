import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";

export type EventConfigurationsRequest = {
  /** The new event configuration values. */
  eventConfigurations?: Record<string, Configuration>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventConfigurationsRequestSchema: Schema<EventConfigurationsRequest> =
  s.object<EventConfigurationsRequest>(
    {
      eventConfigurations: s.optional(
        s.record(
          s.string(),
          s.lazy(() => configurationSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
