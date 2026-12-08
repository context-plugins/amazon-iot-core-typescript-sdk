import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sets the MQTT protocol that is configured in the suite definition. */
export const ProtocolAwsIoTSuitedefinitionsApi = {
  MqttV311: "MqttV3_1_1",
  MqttV5: "MqttV5",
  MqttV311OverWebSocket: "MqttV3_1_1_OverWebSocket",
  MqttV5OverWebSocket: "MqttV5_OverWebSocket",
} as const;
export type ProtocolAwsIoTSuitedefinitionsApi =
  | (typeof ProtocolAwsIoTSuitedefinitionsApi)[keyof typeof ProtocolAwsIoTSuitedefinitionsApi]
  | (string & {});

export const protocolAwsIoTSuitedefinitionsApiSchema: EnumSchema<ProtocolAwsIoTSuitedefinitionsApi> =
  s.enumOf<ProtocolAwsIoTSuitedefinitionsApi>(ProtocolAwsIoTSuitedefinitionsApi);
