import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommandExecutionResult = {
  /** An attribute of type String. For example: "S": "Hello" */
  s?: string;
  /** An attribute of type Boolean. For example: "BOOL": true */
  b?: boolean;
  /** An attribute of type Binary. */
  bin?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandExecutionResultSchema: Schema<CommandExecutionResult> = s.object<CommandExecutionResult>(
  {
    s: s.optional(s.string()),
    b: s.optional(s.boolean()),
    bin: s.optional(s.string()),
    _keysMap: {
      s: "S",
      b: "B",
      bin: "BIN",
    },
  },
  { additionalProperties: s.json() },
);
