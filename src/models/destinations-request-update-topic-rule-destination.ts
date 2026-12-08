import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTDestinationsApiSchema,
  type StatusAwsIoTDestinationsApi,
} from "./status-aws-io-tdestinations-api.js";

export type DestinationsRequestUpdateTopicRuleDestination = {
  /** The ARN of the topic rule destination. */
  arn: string;
  /**
   * The status of the topic rule destination. Valid values are: IN_PROGRESS A topic rule
   * destination was created but has not been confirmed. You can set status to IN_PROGRESS by
   * calling UpdateTopicRuleDestination. Calling UpdateTopicRuleDestination causes a new
   * confirmation challenge to be sent to your confirmation endpoint. ENABLED Confirmation was
   * completed, and traffic to this destination is allowed. You can set status to DISABLED by
   * calling UpdateTopicRuleDestination. DISABLED Confirmation was completed, and traffic to this
   * destination is not allowed. You can set status to ENABLED by calling U
   */
  status: StatusAwsIoTDestinationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationsRequestUpdateTopicRuleDestinationSchema: Schema<DestinationsRequestUpdateTopicRuleDestination> =
  s.object<DestinationsRequestUpdateTopicRuleDestination>(
    {
      arn: s.string(),
      status: statusAwsIoTDestinationsApiSchema,
    },
    { additionalProperties: s.json() },
  );
