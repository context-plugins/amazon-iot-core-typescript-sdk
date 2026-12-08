import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiIotwirelessTagSchema, type ApiIotwirelessTag } from "./api-iotwireless-tag.js";
import { loRaWanDeviceSchema, type LoRaWanDevice } from "./lo-ra-wan-device.js";
import { positioningEnabledSchema, type PositioningEnabled } from "./positioning-enabled.js";
import {
  sidewalkCreateWirelessDeviceSchema,
  type SidewalkCreateWirelessDevice,
} from "./sidewalk-create-wireless-device.js";
import { typeSidewalkSchema, type TypeSidewalk } from "./type-sidewalk.js";

export type WirelessDevicesRequest = {
  /** The wireless device type. */
  type: TypeSidewalk;
  /**
   * The name of the new resource. The following special characters aren't accepted: &lt;&gt;^#~$
   */
  name?: string;
  /** The description of the new resource. */
  description?: string;
  /** The name of the destination to assign to the new wireless device. */
  destinationName: string;
  /**
   * Each resource must have a unique client request token. The client token is used to implement
   * idempotency. It ensures that the request completes no more than one time. If you retry a
   * request with the same token and the same parameters, the request will complete successfully.
   * However, if you try to create a new resource using the same token but different parameters, an
   * HTTP 409 conflict occurs. If you omit this value, AWS SDKs will automatically generate a unique
   * client request. For more information about idempotency, see Ensuring idempotency in Amazon EC2
   * API requests.
   */
  clientRequestToken?: string;
  loRaWan?: LoRaWanDevice;
  /**
   * The tags to attach to the new wireless device. Tags are metadata that you can use to manage a
   * resource.
   */
  tags?: ApiIotwirelessTag[];
  /** The integration status of the Device Location feature for LoRaWAN and Sidewalk devices. */
  positioning?: PositioningEnabled;
  sidewalk?: SidewalkCreateWirelessDevice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessDevicesRequestSchema: Schema<WirelessDevicesRequest> = s.object<WirelessDevicesRequest>(
  {
    type: typeSidewalkSchema,
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    destinationName: s.string(),
    clientRequestToken: s.optional(s.string()),
    loRaWan: s.optional(s.lazy(() => loRaWanDeviceSchema)),
    tags: s.optional(s.array(s.lazy(() => apiIotwirelessTagSchema))),
    positioning: s.optional(s.lazy(() => positioningEnabledSchema)),
    sidewalk: s.optional(s.lazy(() => sidewalkCreateWirelessDeviceSchema)),
    _keysMap: {
      type: "Type",
      name: "Name",
      description: "Description",
      destinationName: "DestinationName",
      clientRequestToken: "ClientRequestToken",
      loRaWan: "LoRaWAN",
      tags: "Tags",
      positioning: "Positioning",
      sidewalk: "Sidewalk",
    },
  },
  { additionalProperties: s.json() },
);
