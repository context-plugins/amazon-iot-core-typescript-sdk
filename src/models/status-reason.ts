import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatusReason = {
  /** A code that provides additional context for the command execution status. */
  reasonCode: string;
  /**
   * A literal string for devices to optionally provide additional information about the reason code
   * for a command execution status.
   */
  reasonDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusReasonSchema: Schema<StatusReason> = s.object<StatusReason>(
  {
    reasonCode: s.string(),
    reasonDescription: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
