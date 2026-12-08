import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mqtt5ConfigurationSchema, type Mqtt5Configuration } from "./mqtt5-configuration.js";

export type ThingTypeProperties = {
  /** The description of the thing type. */
  thingTypeDescription?: string;
  /** A list of searchable thing attribute names. */
  searchableAttributes?: string[];
  mqtt5Configuration?: Mqtt5Configuration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingTypePropertiesSchema: Schema<ThingTypeProperties> = s.object<ThingTypeProperties>(
  {
    thingTypeDescription: s.optional(s.string()),
    searchableAttributes: s.optional(s.array(s.string())),
    mqtt5Configuration: s.optional(s.lazy(() => mqtt5ConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
