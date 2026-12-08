import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourcePositionResponse = {
  /**
   * The position information of the resource, displayed as a JSON payload. The payload uses the
   * GeoJSON format, which a format that's used to encode geographic data structures. For more
   * information, see GeoJSON.
   */
  geoJsonPayload?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePositionResponseSchema: Schema<GetResourcePositionResponse> =
  s.object<GetResourcePositionResponse>(
    {
      geoJsonPayload: s.optional(s.string()),
      _keysMap: {
        geoJsonPayload: "GeoJsonPayload",
      },
    },
    { additionalProperties: s.json() },
  );
