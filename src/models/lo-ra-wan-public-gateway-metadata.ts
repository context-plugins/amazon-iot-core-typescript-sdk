import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoRaWanPublicGatewayMetadata = {
  /** The ID of the LoRaWAN public network provider. */
  providerNetId?: string;
  /** The ID of the gateways that are operated by the network provider. */
  id?: string;
  /** The RSSI (received signal strength indicator) value. */
  rssi?: number;
  /** The SNR (signal to noise ratio) value. */
  snr?: number;
  rfRegion?: string;
  /** Boolean that indicates whether downlink is allowed using the network. */
  dlAllowed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanPublicGatewayMetadataSchema: Schema<LoRaWanPublicGatewayMetadata> =
  s.object<LoRaWanPublicGatewayMetadata>(
    {
      providerNetId: s.optional(s.string()),
      id: s.optional(s.string()),
      rssi: s.optional(s.float64()),
      snr: s.optional(s.float64()),
      rfRegion: s.optional(s.string()),
      dlAllowed: s.optional(s.boolean()),
      _keysMap: {
        providerNetId: "ProviderNetId",
        id: "Id",
        rssi: "Rssi",
        snr: "Snr",
        rfRegion: "RfRegion",
        dlAllowed: "DlAllowed",
      },
    },
    { additionalProperties: s.json() },
  );
