import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanGatewaySchema, type LoRaWanGateway } from "./lo-ra-wan-gateway.js";

export type GetWirelessGatewayResponse = {
  /** The name of the resource. */
  name?: string;
  /** The ID of the wireless gateway. */
  id?: string;
  /** The description of the resource. */
  description?: string;
  loRaWan?: LoRaWanGateway;
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /**
   * The name of the thing associated with the wireless gateway. The value is empty if a thing isn't
   * associated with the gateway.
   */
  thingName?: string;
  /** The ARN of the thing associated with the wireless gateway. */
  thingArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWirelessGatewayResponseSchema: Schema<GetWirelessGatewayResponse> =
  s.object<GetWirelessGatewayResponse>(
    {
      name: s.optional(s.string()),
      id: s.optional(s.string()),
      description: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanGatewaySchema)),
      arn: s.optional(s.string()),
      thingName: s.optional(s.string()),
      thingArn: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        id: "Id",
        description: "Description",
        loRaWan: "LoRaWAN",
        arn: "Arn",
        thingName: "ThingName",
        thingArn: "ThingArn",
      },
    },
    { additionalProperties: s.json() },
  );
