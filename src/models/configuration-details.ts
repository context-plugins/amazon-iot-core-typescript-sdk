import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationStatusSchema, type ConfigurationStatus } from "./configuration-status.js";

export type ConfigurationDetails = {
  /**
   * The health status of KMS key and KMS access role. If either KMS key or KMS access role is
   * UNHEALTHY, the return value will be UNHEALTHY. To use a customer managed KMS key, the value of
   * configurationStatus must be HEALTHY.
   */
  configurationStatus?: ConfigurationStatus;
  /**
   * The error code that indicates either the KMS key or the KMS access role is UNHEALTHY. Valid
   * values: KMS_KEY_VALIDATION_ERROR and ROLE_VALIDATION_ERROR.
   */
  errorCode?: string;
  /** The detailed error message that corresponds to the errorCode. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationDetailsSchema: Schema<ConfigurationDetails> = s.object<ConfigurationDetails>(
  {
    configurationStatus: s.optional(s.lazy(() => configurationStatusSchema)),
    errorCode: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
