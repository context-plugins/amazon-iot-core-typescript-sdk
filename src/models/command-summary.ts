import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommandSummary = {
  /** The Amazon Resource Name (ARN) of the command. */
  commandArn?: string;
  /** The unique identifier of the command. */
  commandId?: string;
  /** The display name of the command. */
  displayName?: string;
  /** Indicates whether the command has been deprecated. */
  deprecated?: boolean;
  /** The timestamp, when the command was created. */
  createdAt?: Date;
  /** The timestamp, when the command was last updated. */
  lastUpdatedAt?: Date;
  /** Indicates whether the command is pending deletion. */
  pendingDeletion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandSummarySchema: Schema<CommandSummary> = s.object<CommandSummary>(
  {
    commandArn: s.optional(s.string()),
    commandId: s.optional(s.string()),
    displayName: s.optional(s.string()),
    deprecated: s.optional(s.boolean()),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    pendingDeletion: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
