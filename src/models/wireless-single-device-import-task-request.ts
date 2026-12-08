import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiIotwirelessTagSchema, type ApiIotwirelessTag } from "./api-iotwireless-tag.js";
import { positioningSchema, type Positioning } from "./positioning.js";
import {
  sidewalkSingleStartImportInfoSchema,
  type SidewalkSingleStartImportInfo,
} from "./sidewalk-single-start-import-info.js";

export type WirelessSingleDeviceImportTaskRequest = {
  /**
   * The name of the Sidewalk destination that describes the IoT rule to route messages from the
   * device in the import task that will be onboarded to AWS IoT Wireless.
   */
  destinationName: string;
  clientRequestToken?: string;
  /** The name of the wireless device for which an import task is being started. */
  deviceName?: string;
  tags?: ApiIotwirelessTag[];
  /** The integration status of the Device Location feature for Sidewalk devices. */
  positioning?: Positioning;
  sidewalk: SidewalkSingleStartImportInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessSingleDeviceImportTaskRequestSchema: Schema<WirelessSingleDeviceImportTaskRequest> =
  s.object<WirelessSingleDeviceImportTaskRequest>(
    {
      destinationName: s.string(),
      clientRequestToken: s.optional(s.string()),
      deviceName: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => apiIotwirelessTagSchema))),
      positioning: s.optional(s.lazy(() => positioningSchema)),
      sidewalk: sidewalkSingleStartImportInfoSchema,
      _keysMap: {
        destinationName: "DestinationName",
        clientRequestToken: "ClientRequestToken",
        deviceName: "DeviceName",
        tags: "Tags",
        positioning: "Positioning",
        sidewalk: "Sidewalk",
      },
    },
    { additionalProperties: s.json() },
  );
