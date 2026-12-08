import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingGroupProperties = {
  /** The description of the billing group. */
  billingGroupDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingGroupPropertiesSchema: Schema<BillingGroupProperties> = s.object<BillingGroupProperties>(
  {
    billingGroupDescription: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
