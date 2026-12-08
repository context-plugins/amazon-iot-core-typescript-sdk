import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoRaWanGatewayVersion = {
  /** The version of the wireless gateway firmware. */
  packageVersion?: string;
  /** The model number of the wireless gateway. */
  model?: string;
  /** The basic station version of the wireless gateway. */
  station?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanGatewayVersionSchema: Schema<LoRaWanGatewayVersion> = s.object<LoRaWanGatewayVersion>(
  {
    packageVersion: s.optional(s.string()),
    model: s.optional(s.string()),
    station: s.optional(s.string()),
    _keysMap: {
      packageVersion: "PackageVersion",
      model: "Model",
      station: "Station",
    },
  },
  { additionalProperties: s.json() },
);
