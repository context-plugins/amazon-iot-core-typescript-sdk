import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingGroupPropertiesSchema, type BillingGroupProperties } from "./billing-group-properties.js";

export type BillingGroupsRequestUpdateBillingGroup = {
  billingGroupProperties: BillingGroupProperties;
  /**
   * The expected version of the billing group. If the version of the billing group does not match
   * the expected version specified in the request, the UpdateBillingGroup request is rejected with
   * a VersionConflictException.
   */
  expectedVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingGroupsRequestUpdateBillingGroupSchema: Schema<BillingGroupsRequestUpdateBillingGroup> =
  s.object<BillingGroupsRequestUpdateBillingGroup>(
    {
      billingGroupProperties: billingGroupPropertiesSchema,
      expectedVersion: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
