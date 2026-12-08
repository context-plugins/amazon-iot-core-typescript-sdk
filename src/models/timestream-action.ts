import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timestreamDimensionSchema, type TimestreamDimension } from "./timestream-dimension.js";
import { timestreamTimestampSchema, type TimestreamTimestamp } from "./timestream-timestamp.js";

export type TimestreamAction = {
  /**
   * The ARN of the role that grants permission to write to the Amazon Timestream database table.
   */
  roleArn: string;
  /** The name of an Amazon Timestream database. */
  databaseName: string;
  /** The name of the database table into which to write the measure records. */
  tableName: string;
  /** Metadata attributes of the time series that are written in each measure record. */
  dimensions: TimestreamDimension[];
  timestamp?: TimestreamTimestamp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestreamActionSchema: Schema<TimestreamAction> = s.object<TimestreamAction>(
  {
    roleArn: s.string(),
    databaseName: s.string(),
    tableName: s.string(),
    dimensions: s.array(s.lazy(() => timestreamDimensionSchema)),
    timestamp: s.optional(s.lazy(() => timestreamTimestampSchema)),
  },
  { additionalProperties: s.json() },
);
