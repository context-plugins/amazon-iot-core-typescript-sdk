import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingAttribute = {
  /** The name of the thing. */
  thingName?: string;
  /** The name of the thing type, if the thing has been associated with a type. */
  thingTypeName?: string;
  /** The thing ARN. */
  thingArn?: string;
  /** A list of thing attributes which are name-value pairs. */
  attributes?: Record<string, string>;
  /** The version of the thing record in the registry. */
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingAttributeSchema: Schema<ThingAttribute> = s.object<ThingAttribute>(
  {
    thingName: s.optional(s.string()),
    thingTypeName: s.optional(s.string()),
    thingArn: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    version: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
