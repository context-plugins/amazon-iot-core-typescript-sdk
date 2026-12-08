import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WiFiAccessPoint = {
  /** Wi-Fi MAC Address. */
  macAddress: string;
  /** Received signal strength (dBm) of the WLAN measurement data. */
  rss: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wiFiAccessPointSchema: Schema<WiFiAccessPoint> = s.object<WiFiAccessPoint>(
  {
    macAddress: s.string(),
    rss: s.int(),
    _keysMap: {
      macAddress: "MacAddress",
      rss: "Rss",
    },
  },
  { additionalProperties: s.json() },
);
