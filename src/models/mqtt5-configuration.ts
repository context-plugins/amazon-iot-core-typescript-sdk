import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propagatingAttributeSchema, type PropagatingAttribute } from "./propagating-attribute.js";

export type Mqtt5Configuration = {
  /** An object that represents the propagating thing attributes and the connection attributes. */
  propagatingAttributes?: PropagatingAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mqtt5ConfigurationSchema: Schema<Mqtt5Configuration> = s.object<Mqtt5Configuration>(
  {
    propagatingAttributes: s.optional(s.array(s.lazy(() => propagatingAttributeSchema))),
  },
  { additionalProperties: s.json() },
);
