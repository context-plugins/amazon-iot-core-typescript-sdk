import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateScheduledAuditResponse = {
  /** The ARN of the scheduled audit. */
  scheduledAuditArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateScheduledAuditResponseSchema: Schema<UpdateScheduledAuditResponse> =
  s.object<UpdateScheduledAuditResponse>(
    {
      scheduledAuditArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
