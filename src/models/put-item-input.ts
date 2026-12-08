import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutItemInput = {
  /** The table where the message data will be written. */
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putItemInputSchema: Schema<PutItemInput> = s.object<PutItemInput>(
  {
    tableName: s.string(),
  },
  { additionalProperties: s.json() },
);
