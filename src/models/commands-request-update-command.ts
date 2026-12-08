import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommandsRequestUpdateCommand = {
  /** The new user-friendly name to use in the console for the command. */
  displayName?: string;
  /** A short text description of the command. */
  description?: string;
  /** A boolean that you can use to specify whether to deprecate a command. */
  deprecated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandsRequestUpdateCommandSchema: Schema<CommandsRequestUpdateCommand> =
  s.object<CommandsRequestUpdateCommand>(
    {
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      deprecated: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
