import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Denotes whether the Amazon ID event topic is enabled or disabled. */
export const AmazonIdEventTopic = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type AmazonIdEventTopic = (typeof AmazonIdEventTopic)[keyof typeof AmazonIdEventTopic] | (string & {});

export const amazonIdEventTopicSchema: EnumSchema<AmazonIdEventTopic> =
  s.enumOf<AmazonIdEventTopic>(AmazonIdEventTopic);
