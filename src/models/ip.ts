import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ip = {
  /** IP address information. */
  ipAddress: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipSchema: Schema<Ip> = s.object<Ip>(
  {
    ipAddress: s.string(),
    _keysMap: {
      ipAddress: "IpAddress",
    },
  },
  { additionalProperties: s.json() },
);
