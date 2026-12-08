import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PositionsRequest = {
  /** The position information of the resource. */
  position: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionsRequestSchema: Schema<PositionsRequest> = s.object<PositionsRequest>(
  {
    position: s.array(s.float64()),
    _keysMap: {
      position: "Position",
    },
  },
  { additionalProperties: s.json() },
);
