import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricsExportConfig = {
  /** The MQTT topic that Device Defender Detect should publish messages to for metrics export. */
  mqttTopic: string;
  /**
   * This role ARN has permission to publish MQTT messages, after which Device Defender Detect can
   * assume the role and publish messages on your behalf.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricsExportConfigSchema: Schema<MetricsExportConfig> = s.object<MetricsExportConfig>(
  {
    mqttTopic: s.string(),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
