import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPositionEstimateResponse = {
  /**
   * The position information of the resource, displayed as a JSON payload. The payload is of type
   * blob and uses the GeoJSON format, which a format that's used to encode geographic data
   * structures. A sample payload contains the timestamp information, the WGS84 coordinates of the
   * location, and the accuracy and confidence level. For more information and examples, see Resolve
   * device location (console).
   */
  geoJsonPayload?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPositionEstimateResponseSchema: Schema<GetPositionEstimateResponse> =
  s.object<GetPositionEstimateResponse>(
    {
      geoJsonPayload: s.optional(s.string()),
      _keysMap: {
        geoJsonPayload: "GeoJsonPayload",
      },
    },
    { additionalProperties: s.json() },
  );
