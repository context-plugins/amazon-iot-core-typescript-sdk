import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateMitigationActionResponse = {
  /** The ARN for the new mitigation action. */
  actionArn?: string;
  /** A unique identifier for the mitigation action. */
  actionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateMitigationActionResponseSchema: Schema<UpdateMitigationActionResponse> =
  s.object<UpdateMitigationActionResponse>(
    {
      actionArn: s.optional(s.string()),
      actionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
