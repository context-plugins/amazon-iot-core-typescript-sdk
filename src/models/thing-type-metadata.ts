import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingTypeMetadata = {
  /**
   * Whether the thing type is deprecated. If true, no new things could be associated with this
   * type.
   */
  deprecated?: boolean;
  /** The date and time when the thing type was deprecated. */
  deprecationDate?: Date;
  /** The date and time when the thing type was created. */
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingTypeMetadataSchema: Schema<ThingTypeMetadata> = s.object<ThingTypeMetadata>(
  {
    deprecated: s.optional(s.boolean()),
    deprecationDate: s.optional(s.dateTime()),
    creationDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
