import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectivityFilterSchema, type ConnectivityFilter } from "./connectivity-filter.js";
import { geoLocationTargetSchema, type GeoLocationTarget } from "./geo-location-target.js";

export type IndexingFilter = {
  /**
   * The shadow names that you select to index. The default maximum number of shadow names for
   * indexing is 10. To increase the limit, see Amazon Web Services IoT Device Management Quotas in
   * the Amazon Web Services General Reference.
   */
  namedShadowNames?: string[];
  /**
   * The list of geolocation targets that you select to index. The default maximum number of
   * geolocation targets for indexing is 1. To increase the limit, see Amazon Web Services IoT
   * Device Management Quotas in the Amazon Web Services General Reference.
   */
  geoLocations?: GeoLocationTarget[];
  connectivity?: ConnectivityFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indexingFilterSchema: Schema<IndexingFilter> = s.object<IndexingFilter>(
  {
    namedShadowNames: s.optional(s.array(s.string())),
    geoLocations: s.optional(s.array(s.lazy(() => geoLocationTargetSchema))),
    connectivity: s.optional(s.lazy(() => connectivityFilterSchema)),
  },
  { additionalProperties: s.json() },
);
