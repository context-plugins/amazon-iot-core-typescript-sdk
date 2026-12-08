import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateScheduledAuditResponse = {
  /** The ARN of the scheduled audit. */
  scheduledAuditArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createScheduledAuditResponseSchema: Schema<CreateScheduledAuditResponse> =
  s.object<CreateScheduledAuditResponse>(
    {
      scheduledAuditArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
