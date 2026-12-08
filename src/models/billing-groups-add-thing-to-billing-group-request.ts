import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingGroupsAddThingToBillingGroupRequest = {
  /**
   * The name of the billing group. This call is asynchronous. It might take several seconds for the
   * detachment to propagate.
   */
  billingGroupName?: string;
  /** The ARN of the billing group. */
  billingGroupArn?: string;
  /** The name of the thing to be added to the billing group. */
  thingName?: string;
  /** The ARN of the thing to be added to the billing group. */
  thingArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingGroupsAddThingToBillingGroupRequestSchema: Schema<BillingGroupsAddThingToBillingGroupRequest> =
  s.object<BillingGroupsAddThingToBillingGroupRequest>(
    {
      billingGroupName: s.optional(s.string()),
      billingGroupArn: s.optional(s.string()),
      thingName: s.optional(s.string()),
      thingArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
