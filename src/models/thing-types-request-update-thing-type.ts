import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thingTypePropertiesSchema, type ThingTypeProperties } from "./thing-type-properties.js";

export type ThingTypesRequestUpdateThingType = {
  thingTypeProperties?: ThingTypeProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingTypesRequestUpdateThingTypeSchema: Schema<ThingTypesRequestUpdateThingType> =
  s.object<ThingTypesRequestUpdateThingType>(
    {
      thingTypeProperties: s.optional(s.lazy(() => thingTypePropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
