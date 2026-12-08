import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiTunnelingIotTag = {
  /** The key of the tag. */
  key: string;
  /** The value of the tag. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiTunnelingIotTagSchema: Schema<ApiTunnelingIotTag> = s.object<ApiTunnelingIotTag>(
  {
    key: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
