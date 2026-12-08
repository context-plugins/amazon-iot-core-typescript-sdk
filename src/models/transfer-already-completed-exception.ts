import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransferAlreadyCompletedException = {
  /** The message for the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transferAlreadyCompletedExceptionSchema: Schema<TransferAlreadyCompletedException> =
  s.object<TransferAlreadyCompletedException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
