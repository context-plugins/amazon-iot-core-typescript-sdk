import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingGroupPropertiesSchema, type BillingGroupProperties } from "./billing-group-properties.js";
import { tagSchema, type Tag } from "./tag.js";

export type BillingGroupsRequest = {
  billingGroupProperties?: BillingGroupProperties;
  /** Metadata which can be used to manage the billing group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingGroupsRequestSchema: Schema<BillingGroupsRequest> = s.object<BillingGroupsRequest>(
  {
    billingGroupProperties: s.optional(s.lazy(() => billingGroupPropertiesSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
