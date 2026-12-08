import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateBillingGroupResponse = {
  /** The name you gave to the billing group. */
  billingGroupName?: string;
  /** The ARN of the billing group. */
  billingGroupArn?: string;
  /** The ID of the billing group. */
  billingGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBillingGroupResponseSchema: Schema<CreateBillingGroupResponse> =
  s.object<CreateBillingGroupResponse>(
    {
      billingGroupName: s.optional(s.string()),
      billingGroupArn: s.optional(s.string()),
      billingGroupId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
