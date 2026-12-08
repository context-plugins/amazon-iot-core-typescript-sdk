import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommandPayload = {
  /** The static payload file for the command. */
  content?: string;
  /**
   * The content type that specifies the format type of the payload file. This field must use a
   * type/subtype format, such as application/json. For information about various content types, see
   * Common MIME types.
   */
  contentType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandPayloadSchema: Schema<CommandPayload> = s.object<CommandPayload>(
  {
    content: s.optional(s.string()),
    contentType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
