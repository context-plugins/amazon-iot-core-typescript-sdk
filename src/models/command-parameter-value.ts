import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommandParameterValue = {
  /** An attribute of type String. For example: "S": "Hello" */
  s?: string;
  /** An attribute of type Boolean. For example: "BOOL": true */
  b?: boolean;
  /** An attribute of type Integer (Thirty-Two Bits). */
  i?: number;
  /** An attribute of type Long. */
  l?: number;
  /** An attribute of type Double (Sixty-Four Bits). */
  d?: number;
  /** An attribute of type Binary. For example: "B": "dGhpcyB0ZXh0IGlzIGJhc2U2NC1lbmNvZGVk" */
  bin?: string;
  /** An attribute of type unsigned long. */
  ul?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandParameterValueSchema: Schema<CommandParameterValue> = s.object<CommandParameterValue>(
  {
    s: s.optional(s.string()),
    b: s.optional(s.boolean()),
    i: s.optional(s.int()),
    l: s.optional(s.int()),
    d: s.optional(s.float64()),
    bin: s.optional(s.string()),
    ul: s.optional(s.string()),
    _keysMap: {
      s: "S",
      b: "B",
      i: "I",
      l: "L",
      d: "D",
      bin: "BIN",
      ul: "UL",
    },
  },
  { additionalProperties: s.json() },
);
