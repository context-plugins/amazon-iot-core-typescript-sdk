import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpUrlDestinationSummarySchema,
  type HttpUrlDestinationSummary,
} from "./http-url-destination-summary.js";
import {
  influxDbDestinationSummarySchema,
  type InfluxDbDestinationSummary,
} from "./influx-db-destination-summary.js";
import {
  statusAwsIoTDestinationsApiSchema,
  type StatusAwsIoTDestinationsApi,
} from "./status-aws-io-tdestinations-api.js";
import { vpcDestinationSummarySchema, type VpcDestinationSummary } from "./vpc-destination-summary.js";

export type TopicRuleDestinationSummary = {
  /** The topic rule destination ARN. */
  arn?: string;
  /**
   * The status of the topic rule destination. Valid values are: IN_PROGRESS A topic rule
   * destination was created but has not been confirmed. You can set status to IN_PROGRESS by
   * calling UpdateTopicRuleDestination. Calling UpdateTopicRuleDestination causes a new
   * confirmation challenge to be sent to your confirmation endpoint. ENABLED Confirmation was
   * completed, and traffic to this destination is allowed. You can set status to DISABLED by
   * calling UpdateTopicRuleDestination. DISABLED Confirmation was completed, and traffic to this
   * destination is not allowed. You can set status to ENABLED by calling U
   */
  status?: StatusAwsIoTDestinationsApi;
  /** The date and time when the topic rule destination was created. */
  createdAt?: Date;
  /** The date and time when the topic rule destination was last updated. */
  lastUpdatedAt?: Date;
  /** The reason the topic rule destination is in the current status. */
  statusReason?: string;
  httpUrlSummary?: HttpUrlDestinationSummary;
  vpcDestinationSummary?: VpcDestinationSummary;
  influxDbSummary?: InfluxDbDestinationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topicRuleDestinationSummarySchema: Schema<TopicRuleDestinationSummary> =
  s.object<TopicRuleDestinationSummary>(
    {
      arn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsIoTDestinationsApiSchema)),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      statusReason: s.optional(s.string()),
      httpUrlSummary: s.optional(s.lazy(() => httpUrlDestinationSummarySchema)),
      vpcDestinationSummary: s.optional(s.lazy(() => vpcDestinationSummarySchema)),
      influxDbSummary: s.optional(s.lazy(() => influxDbDestinationSummarySchema)),
      _keysMap: {
        influxDbSummary: "influxDBSummary",
      },
    },
    { additionalProperties: s.json() },
  );
