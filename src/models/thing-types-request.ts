import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import { thingTypePropertiesSchema, type ThingTypeProperties } from "./thing-type-properties.js";

export type ThingTypesRequest = {
  thingTypeProperties?: ThingTypeProperties;
  /** Metadata which can be used to manage the thing type. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingTypesRequestSchema: Schema<ThingTypesRequest> = s.object<ThingTypesRequest>(
  {
    thingTypeProperties: s.optional(s.lazy(() => thingTypePropertiesSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
