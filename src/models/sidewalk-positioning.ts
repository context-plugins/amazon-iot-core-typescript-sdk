import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SidewalkPositioning = {
  /** The location destination name of the Sidewalk device. */
  destinationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkPositioningSchema: Schema<SidewalkPositioning> = s.object<SidewalkPositioning>(
  {
    destinationName: s.optional(s.string()),
    _keysMap: {
      destinationName: "DestinationName",
    },
  },
  { additionalProperties: s.json() },
);
