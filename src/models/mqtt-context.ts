import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MqttContext = {
  /** The value of the username key in an MQTT authorization request. */
  username?: string;
  /** The value of the password key in an MQTT authorization request. */
  password?: string;
  /** The value of the clientId key in an MQTT authorization request. */
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mqttContextSchema: Schema<MqttContext> = s.object<MqttContext>(
  {
    username: s.optional(s.string()),
    password: s.optional(s.string()),
    clientId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
