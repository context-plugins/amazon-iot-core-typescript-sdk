import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanGatewayMetadataSchema, type LoRaWanGatewayMetadata } from "./lo-ra-wan-gateway-metadata.js";
import {
  loRaWanPublicGatewayMetadataSchema,
  type LoRaWanPublicGatewayMetadata,
} from "./lo-ra-wan-public-gateway-metadata.js";

export type LoRaWanDeviceMetadata = {
  /** The DevEUI value. */
  devEui?: string;
  /** The FPort value. */
  fPort?: number;
  /** The DataRate value. */
  dataRate?: number;
  /** The device's channel frequency in Hz. */
  frequency?: number;
  /** The date and time of the metadata. */
  timestamp?: string;
  /** Information about the gateways accessed by the device. */
  gateways?: LoRaWanGatewayMetadata[];
  /** Information about the LoRaWAN public network accessed by the device. */
  publicGateways?: LoRaWanPublicGatewayMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanDeviceMetadataSchema: Schema<LoRaWanDeviceMetadata> = s.object<LoRaWanDeviceMetadata>(
  {
    devEui: s.optional(s.string()),
    fPort: s.optional(s.int()),
    dataRate: s.optional(s.int()),
    frequency: s.optional(s.int()),
    timestamp: s.optional(s.string()),
    gateways: s.optional(s.array(s.lazy(() => loRaWanGatewayMetadataSchema))),
    publicGateways: s.optional(s.array(s.lazy(() => loRaWanPublicGatewayMetadataSchema))),
    _keysMap: {
      devEui: "DevEui",
      fPort: "FPort",
      dataRate: "DataRate",
      frequency: "Frequency",
      timestamp: "Timestamp",
      gateways: "Gateways",
      publicGateways: "PublicGateways",
    },
  },
  { additionalProperties: s.json() },
);
