import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Beaconing = {
  /** The data rate for gateways that are sending the beacons. */
  dataRate?: number;
  /** The frequency list for the gateways to send the beacons. */
  frequencies?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const beaconingSchema: Schema<Beaconing> = s.object<Beaconing>(
  {
    dataRate: s.optional(s.int()),
    frequencies: s.optional(s.array(s.int())),
    _keysMap: {
      dataRate: "DataRate",
      frequencies: "Frequencies",
    },
  },
  { additionalProperties: s.json() },
);
