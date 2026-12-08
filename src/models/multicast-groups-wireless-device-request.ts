import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MulticastGroupsWirelessDeviceRequest = {
  wirelessDeviceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastGroupsWirelessDeviceRequestSchema: Schema<MulticastGroupsWirelessDeviceRequest> =
  s.object<MulticastGroupsWirelessDeviceRequest>(
    {
      wirelessDeviceId: s.string(),
      _keysMap: {
        wirelessDeviceId: "WirelessDeviceId",
      },
    },
    { additionalProperties: s.json() },
  );
