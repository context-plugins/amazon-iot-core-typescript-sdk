import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amazonIdEventTopicSchema, type AmazonIdEventTopic } from "./amazon-id-event-topic.js";

export type SidewalkEventNotificationConfigurations = {
  /** Denotes whether the Amazon ID event topic is enabled or disabled. */
  amazonIdEventTopic?: AmazonIdEventTopic;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkEventNotificationConfigurationsSchema: Schema<SidewalkEventNotificationConfigurations> =
  s.object<SidewalkEventNotificationConfigurations>(
    {
      amazonIdEventTopic: s.optional(s.lazy(() => amazonIdEventTopicSchema)),
      _keysMap: {
        amazonIdEventTopic: "AmazonIdEventTopic",
      },
    },
    { additionalProperties: s.json() },
  );
