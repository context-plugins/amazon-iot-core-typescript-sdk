import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateBillingGroupResponse = {
  /** The latest version of the billing group. */
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillingGroupResponseSchema: Schema<UpdateBillingGroupResponse> =
  s.object<UpdateBillingGroupResponse>(
    {
      version: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
