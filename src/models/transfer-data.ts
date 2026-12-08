import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransferData = {
  /** The transfer message. */
  transferMessage?: string;
  /** The reason why the transfer was rejected. */
  rejectReason?: string;
  /** The date the transfer took place. */
  transferDate?: Date;
  /** The date the transfer was accepted. */
  acceptDate?: Date;
  /** The date the transfer was rejected. */
  rejectDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transferDataSchema: Schema<TransferData> = s.object<TransferData>(
  {
    transferMessage: s.optional(s.string()),
    rejectReason: s.optional(s.string()),
    transferDate: s.optional(s.dateTime()),
    acceptDate: s.optional(s.dateTime()),
    rejectDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
