import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiIotwirelessTagSchema, type ApiIotwirelessTag } from "./api-iotwireless-tag.js";
import {
  positioningVariantOidcsrSchema,
  type PositioningVariantOidcsr,
} from "./positioning-variant-oidcsr.js";
import { sidewalkStartImportInfoSchema, type SidewalkStartImportInfo } from "./sidewalk-start-import-info.js";

export type WirelessDeviceImportTaskRequestStartWirelessDeviceImportTask = {
  /**
   * The name of the Sidewalk destination that describes the IoT rule to route messages from the
   * devices in the import task that are onboarded to AWS IoT Wireless.
   */
  destinationName: string;
  clientRequestToken?: string;
  tags?: ApiIotwirelessTag[];
  /** The integration status of the Device Location feature for Sidewalk devices. */
  positioning?: PositioningVariantOidcsr;
  sidewalk: SidewalkStartImportInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessDeviceImportTaskRequestStartWirelessDeviceImportTaskSchema: Schema<WirelessDeviceImportTaskRequestStartWirelessDeviceImportTask> =
  s.object<WirelessDeviceImportTaskRequestStartWirelessDeviceImportTask>(
    {
      destinationName: s.string(),
      clientRequestToken: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => apiIotwirelessTagSchema))),
      positioning: s.optional(s.lazy(() => positioningVariantOidcsrSchema)),
      sidewalk: sidewalkStartImportInfoSchema,
      _keysMap: {
        destinationName: "DestinationName",
        clientRequestToken: "ClientRequestToken",
        tags: "Tags",
        positioning: "Positioning",
        sidewalk: "Sidewalk",
      },
    },
    { additionalProperties: s.json() },
  );
