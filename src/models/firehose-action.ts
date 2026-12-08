import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FirehoseAction = {
  /** The IAM role that grants access to the Amazon Kinesis Firehose stream. */
  roleArn: string;
  /** The delivery stream name. */
  deliveryStreamName: string;
  /**
   * A character separator that will be used to separate records written to the Firehose stream.
   * Valid values are: '\n' (newline), '\t' (tab), '\r\n' (Windows newline), ',' (comma).
   */
  separator?: string;
  /**
   * Whether to deliver the Kinesis Data Firehose stream as a batch by using PutRecordBatch . The
   * default value is false. When batchMode is true and the rule's SQL statement evaluates to an
   * Array, each Array element forms one record in the PutRecordBatch request. The resulting array
   * can't have more than 500 records.
   */
  batchMode?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firehoseActionSchema: Schema<FirehoseAction> = s.object<FirehoseAction>(
  {
    roleArn: s.string(),
    deliveryStreamName: s.string(),
    separator: s.optional(s.string()),
    batchMode: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
