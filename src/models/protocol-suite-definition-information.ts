import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Gets the MQTT protocol that is configured in the suite definition. */
export const ProtocolSuiteDefinitionInformation = {
  MqttV311: "MqttV3_1_1",
  MqttV5: "MqttV5",
  MqttV311OverWebSocket: "MqttV3_1_1_OverWebSocket",
  MqttV5OverWebSocket: "MqttV5_OverWebSocket",
} as const;
export type ProtocolSuiteDefinitionInformation =
  | (typeof ProtocolSuiteDefinitionInformation)[keyof typeof ProtocolSuiteDefinitionInformation]
  | (string & {});

export const protocolSuiteDefinitionInformationSchema: EnumSchema<ProtocolSuiteDefinitionInformation> =
  s.enumOf<ProtocolSuiteDefinitionInformation>(ProtocolSuiteDefinitionInformation);
