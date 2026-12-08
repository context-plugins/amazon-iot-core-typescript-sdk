import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deviceDefenderIndexingModeSchema,
  type DeviceDefenderIndexingMode,
} from "./device-defender-indexing-mode.js";
import { fieldSchema, type Field } from "./field.js";
import { indexingFilterSchema, type IndexingFilter } from "./indexing-filter.js";
import { namedShadowIndexingModeSchema, type NamedShadowIndexingMode } from "./named-shadow-indexing-mode.js";
import {
  thingConnectivityIndexingModeSchema,
  type ThingConnectivityIndexingMode,
} from "./thing-connectivity-indexing-mode.js";
import { thingIndexingModeSchema, type ThingIndexingMode } from "./thing-indexing-mode.js";

export type ThingIndexingConfiguration = {
  /**
   * Thing indexing mode. Valid values are: REGISTRY – Your thing index contains registry data only.
   * REGISTRY_AND_SHADOW - Your thing index contains registry and shadow data. OFF - Thing indexing
   * is disabled.
   */
  thingIndexingMode: ThingIndexingMode;
  /**
   * Thing connectivity indexing mode. Valid values are: STATUS – Your thing index contains
   * connectivity status. To enable thing connectivity indexing, thingIndexMode must not be set to
   * OFF. OFF - Thing connectivity status indexing is disabled.
   */
  thingConnectivityIndexingMode?: ThingConnectivityIndexingMode;
  /**
   * Device Defender indexing mode. Valid values are: VIOLATIONS – Your thing index contains Device
   * Defender violations. To enable Device Defender indexing, deviceDefenderIndexingMode must not be
   * set to OFF. OFF - Device Defender indexing is disabled. For more information about Device
   * Defender violations, see Device Defender Detect.
   */
  deviceDefenderIndexingMode?: DeviceDefenderIndexingMode;
  /**
   * Named shadow indexing mode. Valid values are: ON – Your thing index contains named shadow. To
   * enable thing named shadow indexing, namedShadowIndexingMode must not be set to OFF. OFF - Named
   * shadow indexing is disabled. For more information about Shadows, see IoT Device Shadow service.
   */
  namedShadowIndexingMode?: NamedShadowIndexingMode;
  /**
   * Contains fields that are indexed and whose types are already known by the Fleet Indexing
   * service. This is an optional field. For more information, see Managed fields in the Amazon Web
   * Services IoT Core Developer Guide. You can't modify managed fields by updating fleet indexing
   * configuration.
   */
  managedFields?: Field[];
  /** Contains custom field names and their data type. */
  customFields?: Field[];
  filter?: IndexingFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingIndexingConfigurationSchema: Schema<ThingIndexingConfiguration> =
  s.object<ThingIndexingConfiguration>(
    {
      thingIndexingMode: thingIndexingModeSchema,
      thingConnectivityIndexingMode: s.optional(s.lazy(() => thingConnectivityIndexingModeSchema)),
      deviceDefenderIndexingMode: s.optional(s.lazy(() => deviceDefenderIndexingModeSchema)),
      namedShadowIndexingMode: s.optional(s.lazy(() => namedShadowIndexingModeSchema)),
      managedFields: s.optional(s.array(s.lazy(() => fieldSchema))),
      customFields: s.optional(s.array(s.lazy(() => fieldSchema))),
      filter: s.optional(s.lazy(() => indexingFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
