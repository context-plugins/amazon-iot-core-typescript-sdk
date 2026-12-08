import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTThingRegistrationTasksApiSchema,
  type StatusAwsIoTThingRegistrationTasksApi,
} from "./status-aws-io-tthing-registration-tasks-api.js";

export type DescribeThingRegistrationTaskResponse = {
  /** The task ID. */
  taskId?: string;
  /** The task creation date. */
  creationDate?: Date;
  /** The date when the task was last modified. */
  lastModifiedDate?: Date;
  /** The task's template. */
  templateBody?: string;
  /** The S3 bucket that contains the input file. */
  inputFileBucket?: string;
  /** The input file key. */
  inputFileKey?: string;
  /** The role ARN that grants access to the input file bucket. */
  roleArn?: string;
  /** The status of the bulk thing provisioning task. */
  status?: StatusAwsIoTThingRegistrationTasksApi;
  /** The message. */
  message?: string;
  /** The number of things successfully provisioned. */
  successCount?: number;
  /** The number of things that failed to be provisioned. */
  failureCount?: number;
  /** The progress of the bulk provisioning task expressed as a percentage. */
  percentageProgress?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeThingRegistrationTaskResponseSchema: Schema<DescribeThingRegistrationTaskResponse> =
  s.object<DescribeThingRegistrationTaskResponse>(
    {
      taskId: s.optional(s.string()),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
      templateBody: s.optional(s.string()),
      inputFileBucket: s.optional(s.string()),
      inputFileKey: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsIoTThingRegistrationTasksApiSchema)),
      message: s.optional(s.string()),
      successCount: s.optional(s.int()),
      failureCount: s.optional(s.int()),
      percentageProgress: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
