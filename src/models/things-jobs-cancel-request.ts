import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingsJobsCancelRequest = {
  /**
   * (Optional) The expected current version of the job execution. Each time you update the job
   * execution, its version is incremented. If the version of the job execution stored in Jobs does
   * not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that
   * contains the current job execution status data is returned. (This makes it unnecessary to
   * perform a separate DescribeJobExecution request in order to obtain the job execution status
   * data.)
   */
  expectedVersion?: number;
  /**
   * A collection of name/value pairs that describe the status of the job execution. If not
   * specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.
   */
  statusDetails?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingsJobsCancelRequestSchema: Schema<ThingsJobsCancelRequest> =
  s.object<ThingsJobsCancelRequest>(
    {
      expectedVersion: s.optional(s.int()),
      statusDetails: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
