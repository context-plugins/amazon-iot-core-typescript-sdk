import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DestinationConfig = {
  /** The name of the IoT thing to which you want to connect. */
  thingName?: string;
  /**
   * A list of service names that identify the target application. The IoT client running on the
   * destination device reads this value and uses it to look up a port or an IP address and a port.
   * The IoT client instantiates the local proxy, which uses this information to connect to the
   * destination application.
   */
  services: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationConfigSchema: Schema<DestinationConfig> = s.object<DestinationConfig>(
  {
    thingName: s.optional(s.string()),
    services: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
