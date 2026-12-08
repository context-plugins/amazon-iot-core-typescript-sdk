import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An enumerated string that speciﬁes the application-layer protocol. SECURE_MQTT - MQTT over TLS.
 * MQTT_WSS - MQTT over WebSocket. HTTPS - HTTP over TLS. DEFAULT - Use a combination of port and
 * Application Layer Protocol Negotiation (ALPN) to specify application_layer protocol. For more
 * information, see Device communication protocols.
 */
export const ApplicationProtocol = {
  SecureMqtt: "SECURE_MQTT",
  MqttWss: "MQTT_WSS",
  Https: "HTTPS",
  Default: "DEFAULT",
} as const;
export type ApplicationProtocol =
  | (typeof ApplicationProtocol)[keyof typeof ApplicationProtocol]
  | (string & {});

export const applicationProtocolSchema: EnumSchema<ApplicationProtocol> =
  s.enumOf<ApplicationProtocol>(ApplicationProtocol);
