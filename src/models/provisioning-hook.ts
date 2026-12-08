import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvisioningHook = {
  /**
   * The payload that was sent to the target function. Note: Only Lambda functions are currently
   * supported.
   */
  payloadVersion?: string;
  /** The ARN of the target function. Note: Only Lambda functions are currently supported. */
  targetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisioningHookSchema: Schema<ProvisioningHook> = s.object<ProvisioningHook>(
  {
    payloadVersion: s.optional(s.string()),
    targetArn: s.string(),
  },
  { additionalProperties: s.json() },
);
