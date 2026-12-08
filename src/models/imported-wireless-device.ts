import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importedSidewalkDeviceSchema, type ImportedSidewalkDevice } from "./imported-sidewalk-device.js";

export type ImportedWirelessDevice = {
  sidewalk?: ImportedSidewalkDevice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importedWirelessDeviceSchema: Schema<ImportedWirelessDevice> = s.object<ImportedWirelessDevice>(
  {
    sidewalk: s.optional(s.lazy(() => importedSidewalkDeviceSchema)),
    _keysMap: {
      sidewalk: "Sidewalk",
    },
  },
  { additionalProperties: s.json() },
);
