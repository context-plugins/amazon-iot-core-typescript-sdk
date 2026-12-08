import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpUrlDestinationConfigurationSchema,
  type HttpUrlDestinationConfiguration,
} from "./http-url-destination-configuration.js";
import {
  influxDbDestinationConfigurationSchema,
  type InfluxDbDestinationConfiguration,
} from "./influx-db-destination-configuration.js";
import {
  vpcDestinationConfigurationSchema,
  type VpcDestinationConfiguration,
} from "./vpc-destination-configuration.js";

export type TopicRuleDestinationConfiguration = {
  httpUrlConfiguration?: HttpUrlDestinationConfiguration;
  vpcConfiguration?: VpcDestinationConfiguration;
  influxDbConfiguration?: InfluxDbDestinationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topicRuleDestinationConfigurationSchema: Schema<TopicRuleDestinationConfiguration> =
  s.object<TopicRuleDestinationConfiguration>(
    {
      httpUrlConfiguration: s.optional(s.lazy(() => httpUrlDestinationConfigurationSchema)),
      vpcConfiguration: s.optional(s.lazy(() => vpcDestinationConfigurationSchema)),
      influxDbConfiguration: s.optional(s.lazy(() => influxDbDestinationConfigurationSchema)),
      _keysMap: {
        influxDbConfiguration: "influxDBConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
