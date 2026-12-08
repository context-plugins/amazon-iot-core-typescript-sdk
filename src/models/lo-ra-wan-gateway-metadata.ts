import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoRaWanGatewayMetadata = {
  /** The gateway's EUI value. */
  gatewayEui?: string;
  /** The SNR value. */
  snr?: number;
  /** The RSSI value. */
  rssi?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanGatewayMetadataSchema: Schema<LoRaWanGatewayMetadata> = s.object<LoRaWanGatewayMetadata>(
  {
    gatewayEui: s.optional(s.string()),
    snr: s.optional(s.float64()),
    rssi: s.optional(s.float64()),
    _keysMap: {
      gatewayEui: "GatewayEui",
      snr: "Snr",
      rssi: "Rssi",
    },
  },
  { additionalProperties: s.json() },
);
