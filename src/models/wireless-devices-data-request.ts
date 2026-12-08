import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { wirelessMetadataSchema, type WirelessMetadata } from "./wireless-metadata.js";

export type WirelessDevicesDataRequest = {
  /**
   * The transmit mode to use to send data to the wireless device. Can be: 0 for UM (unacknowledge
   * mode) or 1 for AM (acknowledge mode).
   */
  transmitMode: number;
  payloadData: string;
  wirelessMetadata?: WirelessMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessDevicesDataRequestSchema: Schema<WirelessDevicesDataRequest> =
  s.object<WirelessDevicesDataRequest>(
    {
      transmitMode: s.int(),
      payloadData: s.string(),
      wirelessMetadata: s.optional(s.lazy(() => wirelessMetadataSchema)),
      _keysMap: {
        transmitMode: "TransmitMode",
        payloadData: "PayloadData",
        wirelessMetadata: "WirelessMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
