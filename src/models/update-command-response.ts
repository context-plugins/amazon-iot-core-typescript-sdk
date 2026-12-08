import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCommandResponse = {
  /** The unique identifier of the command. */
  commandId?: string;
  /** The updated user-friendly display name in the console for the command. */
  displayName?: string;
  /** The updated text description of the command. */
  description?: string;
  /** The boolean that indicates whether the command was deprecated. */
  deprecated?: boolean;
  /** The date and time (epoch timestamp in seconds) when the command was last updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCommandResponseSchema: Schema<UpdateCommandResponse> = s.object<UpdateCommandResponse>(
  {
    commandId: s.optional(s.string()),
    displayName: s.optional(s.string()),
    description: s.optional(s.string()),
    deprecated: s.optional(s.boolean()),
    lastUpdatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
