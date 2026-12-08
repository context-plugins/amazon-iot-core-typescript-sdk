import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type AuditMitigationActionExecutionMetadata = {
  /** The unique identifier for the task that applies the mitigation action. */
  taskId?: string;
  /**
   * The unique identifier for the findings to which the task and associated mitigation action are
   * applied.
   */
  findingId?: string;
  /** The friendly name of the mitigation action being applied by the task. */
  actionName?: string;
  /** The unique identifier for the mitigation action being applied by the task. */
  actionId?: string;
  /** The current status of the task being executed. */
  status?: Status;
  /** The date and time when the task was started. */
  startTime?: Date;
  /**
   * The date and time when the task was completed or canceled. Blank if the task is still running.
   */
  endTime?: Date;
  /** If an error occurred, the code that indicates which type of error occurred. */
  errorCode?: string;
  /** If an error occurred, a message that describes the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditMitigationActionExecutionMetadataSchema: Schema<AuditMitigationActionExecutionMetadata> =
  s.object<AuditMitigationActionExecutionMetadata>(
    {
      taskId: s.optional(s.string()),
      findingId: s.optional(s.string()),
      actionName: s.optional(s.string()),
      actionId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusSchema)),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      errorCode: s.optional(s.string()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
