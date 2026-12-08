import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanDeviceSchema, type LoRaWanDevice } from "./lo-ra-wan-device.js";
import { positioningEnabledSchema, type PositioningEnabled } from "./positioning-enabled.js";
import { sidewalkDeviceSchema, type SidewalkDevice } from "./sidewalk-device.js";
import { typeSidewalkSchema, type TypeSidewalk } from "./type-sidewalk.js";

export type GetWirelessDeviceResponse = {
  /** The wireless device type. */
  type?: TypeSidewalk;
  /** The name of the resource. */
  name?: string;
  /** The description of the resource. */
  description?: string;
  /** The name of the destination to which the device is assigned. */
  destinationName?: string;
  /** The ID of the wireless device. */
  id?: string;
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /**
   * The name of the thing associated with the wireless device. The value is empty if a thing isn't
   * associated with the device.
   */
  thingName?: string;
  /** The ARN of the thing associated with the wireless device. */
  thingArn?: string;
  loRaWan?: LoRaWanDevice;
  sidewalk?: SidewalkDevice;
  /** The integration status of the Device Location feature for LoRaWAN and Sidewalk devices. */
  positioning?: PositioningEnabled;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWirelessDeviceResponseSchema: Schema<GetWirelessDeviceResponse> =
  s.object<GetWirelessDeviceResponse>(
    {
      type: s.optional(s.lazy(() => typeSidewalkSchema)),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      destinationName: s.optional(s.string()),
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      thingName: s.optional(s.string()),
      thingArn: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanDeviceSchema)),
      sidewalk: s.optional(s.lazy(() => sidewalkDeviceSchema)),
      positioning: s.optional(s.lazy(() => positioningEnabledSchema)),
      _keysMap: {
        type: "Type",
        name: "Name",
        description: "Description",
        destinationName: "DestinationName",
        id: "Id",
        arn: "Arn",
        thingName: "ThingName",
        thingArn: "ThingArn",
        loRaWan: "LoRaWAN",
        sidewalk: "Sidewalk",
        positioning: "Positioning",
      },
    },
    { additionalProperties: s.json() },
  );
