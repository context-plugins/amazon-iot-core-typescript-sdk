import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoRaWanListDevice = {
  /** The DevEUI value. */
  devEui?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanListDeviceSchema: Schema<LoRaWanListDevice> = s.object<LoRaWanListDevice>(
  {
    devEui: s.optional(s.string()),
    _keysMap: {
      devEui: "DevEui",
    },
  },
  { additionalProperties: s.json() },
);
