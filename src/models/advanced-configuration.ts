import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { wiFiCellularSchema, type WiFiCellular } from "./wi-fi-cellular.js";

export type AdvancedConfiguration = {
  wiFiCellular?: WiFiCellular;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedConfigurationSchema: Schema<AdvancedConfiguration> = s.object<AdvancedConfiguration>(
  {
    wiFiCellular: s.optional(s.lazy(() => wiFiCellularSchema)),
    _keysMap: {
      wiFiCellular: "WiFiCellular",
    },
  },
  { additionalProperties: s.json() },
);
