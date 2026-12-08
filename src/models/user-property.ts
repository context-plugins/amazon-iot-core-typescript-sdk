import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserProperty = {
  /** A key to be specified in UserProperty. */
  key: string;
  /** A value to be specified in UserProperty. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPropertySchema: Schema<UserProperty> = s.object<UserProperty>(
  {
    key: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
