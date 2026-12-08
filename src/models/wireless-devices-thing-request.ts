import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WirelessDevicesThingRequest = {
  /** The ARN of the thing to associate with the wireless device. */
  thingArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessDevicesThingRequestSchema: Schema<WirelessDevicesThingRequest> =
  s.object<WirelessDevicesThingRequest>(
    {
      thingArn: s.string(),
      _keysMap: {
        thingArn: "ThingArn",
      },
    },
    { additionalProperties: s.json() },
  );
