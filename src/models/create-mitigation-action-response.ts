import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateMitigationActionResponse = {
  /** The ARN for the new mitigation action. */
  actionArn?: string;
  /** A unique identifier for the new mitigation action. */
  actionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMitigationActionResponseSchema: Schema<CreateMitigationActionResponse> =
  s.object<CreateMitigationActionResponse>(
    {
      actionArn: s.optional(s.string()),
      actionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
