import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpUrlDestinationPropertiesSchema,
  type HttpUrlDestinationProperties,
} from "./http-url-destination-properties.js";
import {
  influxDbDestinationPropertiesSchema,
  type InfluxDbDestinationProperties,
} from "./influx-db-destination-properties.js";
import {
  statusAwsIoTDestinationsApiSchema,
  type StatusAwsIoTDestinationsApi,
} from "./status-aws-io-tdestinations-api.js";
import {
  vpcDestinationPropertiesSchema,
  type VpcDestinationProperties,
} from "./vpc-destination-properties.js";

export type TopicRuleDestination = {
  /** The topic rule destination URL. */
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
  /** Additional details or reason why the topic rule destination is in the current status. */
  statusReason?: string;
  httpUrlProperties?: HttpUrlDestinationProperties;
  vpcProperties?: VpcDestinationProperties;
  influxDbProperties?: InfluxDbDestinationProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topicRuleDestinationSchema: Schema<TopicRuleDestination> = s.object<TopicRuleDestination>(
  {
    arn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsIoTDestinationsApiSchema)),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    statusReason: s.optional(s.string()),
    httpUrlProperties: s.optional(s.lazy(() => httpUrlDestinationPropertiesSchema)),
    vpcProperties: s.optional(s.lazy(() => vpcDestinationPropertiesSchema)),
    influxDbProperties: s.optional(s.lazy(() => influxDbDestinationPropertiesSchema)),
    _keysMap: {
      influxDbProperties: "influxDBProperties",
    },
  },
  { additionalProperties: s.json() },
);
