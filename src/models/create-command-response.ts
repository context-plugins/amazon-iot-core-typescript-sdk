import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCommandResponse = {
  /** The unique identifier for the command. */
  commandId?: string;
  /** The Amazon Resource Number (ARN) of the command. For example, arn:aws:iot:::command/ */
  commandArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCommandResponseSchema: Schema<CreateCommandResponse> = s.object<CreateCommandResponse>(
  {
    commandId: s.optional(s.string()),
    commandArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
