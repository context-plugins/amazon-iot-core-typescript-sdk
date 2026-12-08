import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingGroupsRemoveThingFromBillingGroupRequest = {
  /** The name of the billing group. */
  billingGroupName?: string;
  /** The ARN of the billing group. */
  billingGroupArn?: string;
  /** The name of the thing to be removed from the billing group. */
  thingName?: string;
  /** The ARN of the thing to be removed from the billing group. */
  thingArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingGroupsRemoveThingFromBillingGroupRequestSchema: Schema<BillingGroupsRemoveThingFromBillingGroupRequest> =
  s.object<BillingGroupsRemoveThingFromBillingGroupRequest>(
    {
      billingGroupName: s.optional(s.string()),
      billingGroupArn: s.optional(s.string()),
      thingName: s.optional(s.string()),
      thingArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
