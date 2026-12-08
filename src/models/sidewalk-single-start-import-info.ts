import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sidewalkPositioningSchema, type SidewalkPositioning } from "./sidewalk-positioning.js";

export type SidewalkSingleStartImportInfo = {
  /** The Sidewalk manufacturing serial number (SMSN) of the device added to the import task. */
  sidewalkManufacturingSn?: string;
  positioning?: SidewalkPositioning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkSingleStartImportInfoSchema: Schema<SidewalkSingleStartImportInfo> =
  s.object<SidewalkSingleStartImportInfo>(
    {
      sidewalkManufacturingSn: s.optional(s.string()),
      positioning: s.optional(s.lazy(() => sidewalkPositioningSchema)),
      _keysMap: {
        sidewalkManufacturingSn: "SidewalkManufacturingSn",
        positioning: "Positioning",
      },
    },
    { additionalProperties: s.json() },
  );
