import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderSchema, type Order } from "./order.js";

export type GeoLocationTarget = {
  /**
   * The name of the geolocation target field. If the target field is part of a named shadow, you
   * must select the named shadow using the namedShadow filter.
   */
  name?: string;
  /**
   * The order of the geolocation target field. This field is optional. The default value is LatLon.
   */
  order?: Order;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const geoLocationTargetSchema: Schema<GeoLocationTarget> = s.object<GeoLocationTarget>(
  {
    name: s.optional(s.string()),
    order: s.optional(s.lazy(() => orderSchema)),
  },
  { additionalProperties: s.json() },
);
