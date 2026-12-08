import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiIotwirelessTag = {
  /** The tag's key value. */
  key: string;
  /** The tag's value. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiIotwirelessTagSchema: Schema<ApiIotwirelessTag> = s.object<ApiIotwirelessTag>(
  {
    key: s.string(),
    value: s.string(),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
