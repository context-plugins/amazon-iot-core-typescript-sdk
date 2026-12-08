import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudwatchAlarmActionSchema, type CloudwatchAlarmAction } from "./cloudwatch-alarm-action.js";
import { cloudwatchLogsActionSchema, type CloudwatchLogsAction } from "./cloudwatch-logs-action.js";
import { cloudwatchMetricActionSchema, type CloudwatchMetricAction } from "./cloudwatch-metric-action.js";
import { dynamoDbActionSchema, type DynamoDbAction } from "./dynamo-db-action.js";
import { dynamoDBv2ActionSchema, type DynamoDBv2Action } from "./dynamo-dbv2-action.js";
import { elasticsearchActionSchema, type ElasticsearchAction } from "./elasticsearch-action.js";
import { firehoseActionSchema, type FirehoseAction } from "./firehose-action.js";
import { httpActionSchema, type HttpAction } from "./http-action.js";
import { influxDbActionSchema, type InfluxDbAction } from "./influx-db-action.js";
import { iotAnalyticsActionSchema, type IotAnalyticsAction } from "./iot-analytics-action.js";
import { iotEventsActionSchema, type IotEventsAction } from "./iot-events-action.js";
import { iotSiteWiseActionSchema, type IotSiteWiseAction } from "./iot-site-wise-action.js";
import { kafkaActionSchema, type KafkaAction } from "./kafka-action.js";
import { kinesisActionSchema, type KinesisAction } from "./kinesis-action.js";
import { lambdaActionSchema, type LambdaAction } from "./lambda-action.js";
import { locationActionSchema, type LocationAction } from "./location-action.js";
import { openSearchActionSchema, type OpenSearchAction } from "./open-search-action.js";
import { republishActionSchema, type RepublishAction } from "./republish-action.js";
import { s3ActionSchema, type S3Action } from "./s3-action.js";
import { salesforceActionSchema, type SalesforceAction } from "./salesforce-action.js";
import { snsActionSchema, type SnsAction } from "./sns-action.js";
import { sqsActionSchema, type SqsAction } from "./sqs-action.js";
import { stepFunctionsActionSchema, type StepFunctionsAction } from "./step-functions-action.js";
import { timestreamActionSchema, type TimestreamAction } from "./timestream-action.js";

export type Action = {
  dynamoDb?: DynamoDbAction;
  dynamoDBv2?: DynamoDBv2Action;
  lambda?: LambdaAction;
  sns?: SnsAction;
  sqs?: SqsAction;
  kinesis?: KinesisAction;
  republish?: RepublishAction;
  s3?: S3Action;
  firehose?: FirehoseAction;
  cloudwatchMetric?: CloudwatchMetricAction;
  cloudwatchAlarm?: CloudwatchAlarmAction;
  cloudwatchLogs?: CloudwatchLogsAction;
  elasticsearch?: ElasticsearchAction;
  salesforce?: SalesforceAction;
  iotAnalytics?: IotAnalyticsAction;
  iotEvents?: IotEventsAction;
  iotSiteWise?: IotSiteWiseAction;
  stepFunctions?: StepFunctionsAction;
  timestream?: TimestreamAction;
  http?: HttpAction;
  kafka?: KafkaAction;
  openSearch?: OpenSearchAction;
  location?: LocationAction;
  influxDb?: InfluxDbAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSchema: Schema<Action> = s.object<Action>(
  {
    dynamoDb: s.optional(s.lazy(() => dynamoDbActionSchema)),
    dynamoDBv2: s.optional(s.lazy(() => dynamoDBv2ActionSchema)),
    lambda: s.optional(s.lazy(() => lambdaActionSchema)),
    sns: s.optional(s.lazy(() => snsActionSchema)),
    sqs: s.optional(s.lazy(() => sqsActionSchema)),
    kinesis: s.optional(s.lazy(() => kinesisActionSchema)),
    republish: s.optional(s.lazy(() => republishActionSchema)),
    s3: s.optional(s.lazy(() => s3ActionSchema)),
    firehose: s.optional(s.lazy(() => firehoseActionSchema)),
    cloudwatchMetric: s.optional(s.lazy(() => cloudwatchMetricActionSchema)),
    cloudwatchAlarm: s.optional(s.lazy(() => cloudwatchAlarmActionSchema)),
    cloudwatchLogs: s.optional(s.lazy(() => cloudwatchLogsActionSchema)),
    elasticsearch: s.optional(s.lazy(() => elasticsearchActionSchema)),
    salesforce: s.optional(s.lazy(() => salesforceActionSchema)),
    iotAnalytics: s.optional(s.lazy(() => iotAnalyticsActionSchema)),
    iotEvents: s.optional(s.lazy(() => iotEventsActionSchema)),
    iotSiteWise: s.optional(s.lazy(() => iotSiteWiseActionSchema)),
    stepFunctions: s.optional(s.lazy(() => stepFunctionsActionSchema)),
    timestream: s.optional(s.lazy(() => timestreamActionSchema)),
    http: s.optional(s.lazy(() => httpActionSchema)),
    kafka: s.optional(s.lazy(() => kafkaActionSchema)),
    openSearch: s.optional(s.lazy(() => openSearchActionSchema)),
    location: s.optional(s.lazy(() => locationActionSchema)),
    influxDb: s.optional(s.lazy(() => influxDbActionSchema)),
    _keysMap: {
      dynamoDb: "dynamoDB",
      influxDb: "influxDB",
    },
  },
  { additionalProperties: s.json() },
);
