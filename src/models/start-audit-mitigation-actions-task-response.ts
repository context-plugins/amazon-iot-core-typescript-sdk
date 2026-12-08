import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAuditMitigationActionsTaskResponse = {
  /**
   * The unique identifier for the audit mitigation task. This matches the taskId that you specified
   * in the request.
   */
  taskId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAuditMitigationActionsTaskResponseSchema: Schema<StartAuditMitigationActionsTaskResponse> =
  s.object<StartAuditMitigationActionsTaskResponse>(
    {
      taskId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
