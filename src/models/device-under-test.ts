import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeviceUnderTest = {
  /** Lists device's thing ARN. */
  thingArn?: string;
  /** Lists device's certificate ARN. */
  certificateArn?: string;
  /** Lists device's role ARN. */
  deviceRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceUnderTestSchema: Schema<DeviceUnderTest> = s.object<DeviceUnderTest>(
  {
    thingArn: s.optional(s.string()),
    certificateArn: s.optional(s.string()),
    deviceRoleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
