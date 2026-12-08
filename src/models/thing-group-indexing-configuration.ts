import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";
import { thingGroupIndexingModeSchema, type ThingGroupIndexingMode } from "./thing-group-indexing-mode.js";

export type ThingGroupIndexingConfiguration = {
  /** Thing group indexing mode. */
  thingGroupIndexingMode: ThingGroupIndexingMode;
  /**
   * Contains fields that are indexed and whose types are already known by the Fleet Indexing
   * service. This is an optional field. For more information, see Managed fields in the Amazon Web
   * Services IoT Core Developer Guide. You can't modify managed fields by updating fleet indexing
   * configuration.
   */
  managedFields?: Field[];
  /**
   * A list of thing group fields to index. This list cannot contain any managed fields. Use the
   * GetIndexingConfiguration API to get a list of managed fields. Contains custom field names and
   * their data type.
   */
  customFields?: Field[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingGroupIndexingConfigurationSchema: Schema<ThingGroupIndexingConfiguration> =
  s.object<ThingGroupIndexingConfiguration>(
    {
      thingGroupIndexingMode: thingGroupIndexingModeSchema,
      managedFields: s.optional(s.array(s.lazy(() => fieldSchema))),
      customFields: s.optional(s.array(s.lazy(() => fieldSchema))),
    },
    { additionalProperties: s.json() },
  );
