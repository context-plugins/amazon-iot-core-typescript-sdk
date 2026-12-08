import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationConfigSchema, type ApplicationConfig } from "./application-config.js";
import {
  positioningAwsIoTWirelessDevicesApiSchema,
  type PositioningAwsIoTWirelessDevicesApi,
} from "./positioning-aws-io-twireless-devices-api.js";

export type FPorts = {
  fuota?: number;
  multicast?: number;
  clockSync?: number;
  positioning?: PositioningAwsIoTWirelessDevicesApi;
  /** Optional LoRaWAN application information, which can be used for geolocation. */
  applications?: ApplicationConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fPortsSchema: Schema<FPorts> = s.object<FPorts>(
  {
    fuota: s.optional(s.int()),
    multicast: s.optional(s.int()),
    clockSync: s.optional(s.int()),
    positioning: s.optional(s.lazy(() => positioningAwsIoTWirelessDevicesApiSchema)),
    applications: s.optional(s.array(s.lazy(() => applicationConfigSchema))),
    _keysMap: {
      fuota: "Fuota",
      multicast: "Multicast",
      clockSync: "ClockSync",
      positioning: "Positioning",
      applications: "Applications",
    },
  },
  { additionalProperties: s.json() },
);
