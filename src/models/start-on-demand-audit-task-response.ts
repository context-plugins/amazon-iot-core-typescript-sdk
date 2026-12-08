import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartOnDemandAuditTaskResponse = {
  /** The ID of the on-demand audit you started. */
  taskId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startOnDemandAuditTaskResponseSchema: Schema<StartOnDemandAuditTaskResponse> =
  s.object<StartOnDemandAuditTaskResponse>(
    {
      taskId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
