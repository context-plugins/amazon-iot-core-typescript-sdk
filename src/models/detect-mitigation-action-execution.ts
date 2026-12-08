import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusAwsIoTDetectApiSchema, type StatusAwsIoTDetectApi } from "./status-aws-io-tdetect-api.js";

export type DetectMitigationActionExecution = {
  /** The unique identifier of the task. */
  taskId?: string;
  /** The unique identifier of the violation. */
  violationId?: string;
  /** The friendly name that uniquely identifies the mitigation action. */
  actionName?: string;
  /** The name of the thing. */
  thingName?: string;
  /** The date a mitigation action was started. */
  executionStartDate?: Date;
  /** The date a mitigation action ended. */
  executionEndDate?: Date;
  /** The status of a mitigation action. */
  status?: StatusAwsIoTDetectApi;
  /** The error code of a mitigation action. */
  errorCode?: string;
  /** The message of a mitigation action. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectMitigationActionExecutionSchema: Schema<DetectMitigationActionExecution> =
  s.object<DetectMitigationActionExecution>(
    {
      taskId: s.optional(s.string()),
      violationId: s.optional(s.string()),
      actionName: s.optional(s.string()),
      thingName: s.optional(s.string()),
      executionStartDate: s.optional(s.dateTime()),
      executionEndDate: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusAwsIoTDetectApiSchema)),
      errorCode: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
