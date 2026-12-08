import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WirelessGatewaysRequestUpdateWirelessGateway = {
  /**
   * The new name of the resource. The following special characters aren't accepted: &lt;&gt;^#~$
   */
  name?: string;
  /** A new description of the resource. */
  description?: string;
  joinEuiFilters?: string[][];
  netIdFilters?: string[];
  /** The MaxEIRP value. */
  maxEirp?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessGatewaysRequestUpdateWirelessGatewaySchema: Schema<WirelessGatewaysRequestUpdateWirelessGateway> =
  s.object<WirelessGatewaysRequestUpdateWirelessGateway>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      joinEuiFilters: s.optional(s.array(s.array(s.string()))),
      netIdFilters: s.optional(s.array(s.string())),
      maxEirp: s.optional(s.float64()),
      _keysMap: {
        name: "Name",
        description: "Description",
        joinEuiFilters: "JoinEuiFilters",
        netIdFilters: "NetIdFilters",
        maxEirp: "MaxEirp",
      },
    },
    { additionalProperties: s.json() },
  );
