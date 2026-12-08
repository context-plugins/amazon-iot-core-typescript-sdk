import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanSendDataToDeviceSchema,
  type LoRaWanSendDataToDevice,
} from "./lo-ra-wan-send-data-to-device.js";
import {
  sidewalkSendDataToDeviceSchema,
  type SidewalkSendDataToDevice,
} from "./sidewalk-send-data-to-device.js";

export type WirelessMetadata = {
  loRaWan?: LoRaWanSendDataToDevice;
  sidewalk?: SidewalkSendDataToDevice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessMetadataSchema: Schema<WirelessMetadata> = s.object<WirelessMetadata>(
  {
    loRaWan: s.optional(s.lazy(() => loRaWanSendDataToDeviceSchema)),
    sidewalk: s.optional(s.lazy(() => sidewalkSendDataToDeviceSchema)),
    _keysMap: {
      loRaWan: "LoRaWAN",
      sidewalk: "Sidewalk",
    },
  },
  { additionalProperties: s.json() },
);
