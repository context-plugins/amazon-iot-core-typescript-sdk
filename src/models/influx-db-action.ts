import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { influxDbBatchConfigSchema, type InfluxDbBatchConfig } from "./influx-db-batch-config.js";
import { timestampUnitSchema, type TimestampUnit } from "./timestamp-unit.js";

export type InfluxDbAction = {
  /**
   * The ARN of the InfluxDB topic rule destination that identifies the InfluxDB instance to write
   * to.
   */
  destinationArn: string;
  /**
   * The ARN of the role that grants permission to retrieve the InfluxDB API token from Amazon Web
   * Services Secrets Manager.
   */
  roleArn: string;
  /**
   * The name of the InfluxDB database to write to. In InfluxDB 2, this is the name of the bucket.
   */
  databaseName: string;
  /**
   * The name of the table to write the data point to. This is the measurement name of the InfluxDB
   * line protocol record. Accepts substitution templates.
   */
  tableName: string;
  /**
   * The name of the InfluxDB organization that owns the database. A write to an InfluxDB 2 instance
   * fails if this value isn't set. This value isn't used when the destination is an InfluxDB 3
   * instance.
   */
  organization?: string;
  /**
   * The set of tags to write with each data point. Tags are the indexed metadata of an InfluxDB
   * data point. Tag names and tag values accept substitution templates. A tag name can't use the
   * \@{...} per-element form. A tag name must resolve to the same value for every element of an
   * array payload.
   */
  tags?: Record<string, string>;
  /**
   * The precision of the timestamp written with each data point. Valid values are s (seconds), ms
   * (milliseconds), us (microseconds), and ns (nanoseconds). If omitted, the topic rule action uses
   * ms.
   */
  timestampUnit?: TimestampUnit;
  batchConfig?: InfluxDbBatchConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const influxDbActionSchema: Schema<InfluxDbAction> = s.object<InfluxDbAction>(
  {
    destinationArn: s.string(),
    roleArn: s.string(),
    databaseName: s.string(),
    tableName: s.string(),
    organization: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    timestampUnit: s.optional(s.lazy(() => timestampUnitSchema)),
    batchConfig: s.optional(s.lazy(() => influxDbBatchConfigSchema)),
  },
  { additionalProperties: s.json() },
);
