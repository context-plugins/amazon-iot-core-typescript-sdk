import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingRegistrationTasksRequest = {
  /** The provisioning template. */
  templateBody: string;
  /** The S3 bucket that contains the input file. */
  inputFileBucket: string;
  /**
   * The name of input file within the S3 bucket. This file contains a newline delimited JSON file.
   * Each line contains the parameter values to provision one device (thing).
   */
  inputFileKey: string;
  /** The IAM role ARN that grants permission the input file. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingRegistrationTasksRequestSchema: Schema<ThingRegistrationTasksRequest> =
  s.object<ThingRegistrationTasksRequest>(
    {
      templateBody: s.string(),
      inputFileBucket: s.string(),
      inputFileKey: s.string(),
      roleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
