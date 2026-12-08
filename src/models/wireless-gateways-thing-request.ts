import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WirelessGatewaysThingRequest = {
  /** The ARN of the thing to associate with the wireless gateway. */
  thingArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessGatewaysThingRequestSchema: Schema<WirelessGatewaysThingRequest> =
  s.object<WirelessGatewaysThingRequest>(
    {
      thingArn: s.string(),
      _keysMap: {
        thingArn: "ThingArn",
      },
    },
    { additionalProperties: s.json() },
  );
