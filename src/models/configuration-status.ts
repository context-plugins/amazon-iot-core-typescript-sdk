import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The health status of KMS key and KMS access role. If either KMS key or KMS access role is
 * UNHEALTHY, the return value will be UNHEALTHY. To use a customer managed KMS key, the value of
 * configurationStatus must be HEALTHY.
 */
export const ConfigurationStatus = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type ConfigurationStatus =
  | (typeof ConfigurationStatus)[keyof typeof ConfigurationStatus]
  | (string & {});

export const configurationStatusSchema: EnumSchema<ConfigurationStatus> =
  s.enumOf<ConfigurationStatus>(ConfigurationStatus);
