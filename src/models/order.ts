import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The order of the geolocation target field. This field is optional. The default value is LatLon.
 */
export const Order = {
  LatLon: "LatLon",
  LonLat: "LonLat",
} as const;
export type Order = (typeof Order)[keyof typeof Order] | (string & {});

export const orderSchema: EnumSchema<Order> = s.enumOf<Order>(Order);
