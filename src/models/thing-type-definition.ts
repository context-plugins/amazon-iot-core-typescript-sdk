import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thingTypeMetadataSchema, type ThingTypeMetadata } from "./thing-type-metadata.js";
import { thingTypePropertiesSchema, type ThingTypeProperties } from "./thing-type-properties.js";

export type ThingTypeDefinition = {
  /** The name of the thing type. */
  thingTypeName?: string;
  /** The thing type ARN. */
  thingTypeArn?: string;
  thingTypeProperties?: ThingTypeProperties;
  thingTypeMetadata?: ThingTypeMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingTypeDefinitionSchema: Schema<ThingTypeDefinition> = s.object<ThingTypeDefinition>(
  {
    thingTypeName: s.optional(s.string()),
    thingTypeArn: s.optional(s.string()),
    thingTypeProperties: s.optional(s.lazy(() => thingTypePropertiesSchema)),
    thingTypeMetadata: s.optional(s.lazy(() => thingTypeMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
