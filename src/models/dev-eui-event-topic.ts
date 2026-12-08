import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Denotes whether the Dev EUI join event topic is enabled or disabled. */
export const DevEuiEventTopic = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type DevEuiEventTopic = (typeof DevEuiEventTopic)[keyof typeof DevEuiEventTopic] | (string & {});

export const devEuiEventTopicSchema: EnumSchema<DevEuiEventTopic> =
  s.enumOf<DevEuiEventTopic>(DevEuiEventTopic);
