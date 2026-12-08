import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartDetectMitigationActionsTaskResponse = {
  /** The unique identifier of the task. */
  taskId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDetectMitigationActionsTaskResponseSchema: Schema<StartDetectMitigationActionsTaskResponse> =
  s.object<StartDetectMitigationActionsTaskResponse>(
    {
      taskId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
