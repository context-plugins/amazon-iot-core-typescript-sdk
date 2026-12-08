import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sidewalkResourceTypeEventConfigurationSchema,
  type SidewalkResourceTypeEventConfiguration,
} from "./sidewalk-resource-type-event-configuration.js";

export type DeviceRegistrationStateResourceTypeEventConfiguration = {
  sidewalk?: SidewalkResourceTypeEventConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceRegistrationStateResourceTypeEventConfigurationSchema: Schema<DeviceRegistrationStateResourceTypeEventConfiguration> =
  s.object<DeviceRegistrationStateResourceTypeEventConfiguration>(
    {
      sidewalk: s.optional(s.lazy(() => sidewalkResourceTypeEventConfigurationSchema)),
      _keysMap: {
        sidewalk: "Sidewalk",
      },
    },
    { additionalProperties: s.json() },
  );
