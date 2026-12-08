import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationConfigSchema, type ApplicationConfig } from "./application-config.js";
import {
  positioningAwsIoTWirelessDevicesApiSchema,
  type PositioningAwsIoTWirelessDevicesApi,
} from "./positioning-aws-io-twireless-devices-api.js";

export type UpdateFPorts = {
  positioning?: PositioningAwsIoTWirelessDevicesApi;
  /** LoRaWAN application, which can be used for geolocation by activating positioning. */
  applications?: ApplicationConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFPortsSchema: Schema<UpdateFPorts> = s.object<UpdateFPorts>(
  {
    positioning: s.optional(s.lazy(() => positioningAwsIoTWirelessDevicesApiSchema)),
    applications: s.optional(s.array(s.lazy(() => applicationConfigSchema))),
    _keysMap: {
      positioning: "Positioning",
      applications: "Applications",
    },
  },
  { additionalProperties: s.json() },
);
