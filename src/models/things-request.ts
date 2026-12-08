import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributePayloadSchema, type AttributePayload } from "./attribute-payload.js";

export type ThingsRequest = {
  /** The name of the thing type associated with the new thing. */
  thingTypeName?: string;
  attributePayload?: AttributePayload;
  /** The name of the billing group the thing will be added to. */
  billingGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingsRequestSchema: Schema<ThingsRequest> = s.object<ThingsRequest>(
  {
    thingTypeName: s.optional(s.string()),
    attributePayload: s.optional(s.lazy(() => attributePayloadSchema)),
    billingGroupName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
