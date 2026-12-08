import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributePayload = {
  /**
   * A JSON string containing up to three key-value pair in JSON format. For example:
   * {\"attributes\":{\"string1\":\"string2\"}}
   */
  attributes?: Record<string, string>;
  /**
   * Specifies whether the list of attributes provided in the AttributePayload is merged with the
   * attributes stored in the registry, instead of overwriting them. To remove an attribute, call
   * UpdateThing with an empty attribute value. The merge attribute is only valid when calling
   * UpdateThing or UpdateThingGroup.
   */
  merge?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributePayloadSchema: Schema<AttributePayload> = s.object<AttributePayload>(
  {
    attributes: s.optional(s.record(s.string(), s.string())),
    merge: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
