import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanUpdateDeviceSchema, type LoRaWanUpdateDevice } from "./lo-ra-wan-update-device.js";
import { positioningEnabledSchema, type PositioningEnabled } from "./positioning-enabled.js";
import {
  sidewalkUpdateWirelessDeviceSchema,
  type SidewalkUpdateWirelessDevice,
} from "./sidewalk-update-wireless-device.js";

export type WirelessDevicesRequestUpdateWirelessDevice = {
  /** The name of the new destination for the device. */
  destinationName?: string;
  /**
   * The new name of the resource. The following special characters aren't accepted: &lt;&gt;^#~$
   */
  name?: string;
  /** A new description of the resource. */
  description?: string;
  loRaWan?: LoRaWanUpdateDevice;
  /** The integration status of the Device Location feature for LoRaWAN and Sidewalk devices. */
  positioning?: PositioningEnabled;
  sidewalk?: SidewalkUpdateWirelessDevice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessDevicesRequestUpdateWirelessDeviceSchema: Schema<WirelessDevicesRequestUpdateWirelessDevice> =
  s.object<WirelessDevicesRequestUpdateWirelessDevice>(
    {
      destinationName: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanUpdateDeviceSchema)),
      positioning: s.optional(s.lazy(() => positioningEnabledSchema)),
      sidewalk: s.optional(s.lazy(() => sidewalkUpdateWirelessDeviceSchema)),
      _keysMap: {
        destinationName: "DestinationName",
        name: "Name",
        description: "Description",
        loRaWan: "LoRaWAN",
        positioning: "Positioning",
        sidewalk: "Sidewalk",
      },
    },
    { additionalProperties: s.json() },
  );
