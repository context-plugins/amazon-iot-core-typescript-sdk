import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PropagatingAttribute = {
  /** The key of the user property key-value pair. */
  userPropertyKey?: string;
  /** The user-defined thing attribute that is propagating for MQTT 5 message enrichment. */
  thingAttribute?: string;
  /**
   * The attribute associated with the connection between a device and Amazon Web Services IoT Core.
   */
  connectionAttribute?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propagatingAttributeSchema: Schema<PropagatingAttribute> = s.object<PropagatingAttribute>(
  {
    userPropertyKey: s.optional(s.string()),
    thingAttribute: s.optional(s.string()),
    connectionAttribute: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
