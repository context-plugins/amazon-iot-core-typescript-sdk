import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingGroupMetadataSchema, type BillingGroupMetadata } from "./billing-group-metadata.js";
import { billingGroupPropertiesSchema, type BillingGroupProperties } from "./billing-group-properties.js";

export type DescribeBillingGroupResponse = {
  /** The name of the billing group. */
  billingGroupName?: string;
  /** The ID of the billing group. */
  billingGroupId?: string;
  /** The ARN of the billing group. */
  billingGroupArn?: string;
  /** The version of the billing group. */
  version?: number;
  billingGroupProperties?: BillingGroupProperties;
  billingGroupMetadata?: BillingGroupMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBillingGroupResponseSchema: Schema<DescribeBillingGroupResponse> =
  s.object<DescribeBillingGroupResponse>(
    {
      billingGroupName: s.optional(s.string()),
      billingGroupId: s.optional(s.string()),
      billingGroupArn: s.optional(s.string()),
      version: s.optional(s.int()),
      billingGroupProperties: s.optional(s.lazy(() => billingGroupPropertiesSchema)),
      billingGroupMetadata: s.optional(s.lazy(() => billingGroupMetadataSchema)),
    },
    { additionalProperties: s.json() },
  );
