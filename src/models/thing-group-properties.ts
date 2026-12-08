import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributePayloadSchema, type AttributePayload } from "./attribute-payload.js";

export type ThingGroupProperties = {
  /** The thing group description. */
  thingGroupDescription?: string;
  attributePayload?: AttributePayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingGroupPropertiesSchema: Schema<ThingGroupProperties> = s.object<ThingGroupProperties>(
  {
    thingGroupDescription: s.optional(s.string()),
    attributePayload: s.optional(s.lazy(() => attributePayloadSchema)),
  },
  { additionalProperties: s.json() },
);
