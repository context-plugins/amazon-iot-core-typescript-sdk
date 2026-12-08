import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the topic rule destination. Valid values are: IN_PROGRESS A topic rule destination
 * was created but has not been confirmed. You can set status to IN_PROGRESS by calling
 * UpdateTopicRuleDestination. Calling UpdateTopicRuleDestination causes a new confirmation
 * challenge to be sent to your confirmation endpoint. ENABLED Confirmation was completed, and
 * traffic to this destination is allowed. You can set status to DISABLED by calling
 * UpdateTopicRuleDestination. DISABLED Confirmation was completed, and traffic to this destination
 * is not allowed. You can set status to ENABLED by calling U
 */
export const StatusAwsIoTDestinationsApi = {
  Enabled: "ENABLED",
  InProgress: "IN_PROGRESS",
  Disabled: "DISABLED",
  Error: "ERROR",
  Deleting: "DELETING",
} as const;
export type StatusAwsIoTDestinationsApi =
  | (typeof StatusAwsIoTDestinationsApi)[keyof typeof StatusAwsIoTDestinationsApi]
  | (string & {});

export const statusAwsIoTDestinationsApiSchema: EnumSchema<StatusAwsIoTDestinationsApi> =
  s.enumOf<StatusAwsIoTDestinationsApi>(StatusAwsIoTDestinationsApi);
