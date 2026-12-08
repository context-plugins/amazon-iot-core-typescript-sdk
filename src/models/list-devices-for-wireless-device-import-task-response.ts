import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importedWirelessDeviceSchema, type ImportedWirelessDevice } from "./imported-wireless-device.js";
import {
  positioningVariantOidcsrSchema,
  type PositioningVariantOidcsr,
} from "./positioning-variant-oidcsr.js";
import {
  sidewalkListDevicesForImportInfoSchema,
  type SidewalkListDevicesForImportInfo,
} from "./sidewalk-list-devices-for-import-info.js";

export type ListDevicesForWirelessDeviceImportTaskResponse = {
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /**
   * The name of the Sidewalk destination that describes the IoT rule to route messages received
   * from devices in an import task that are onboarded to AWS IoT Wireless.
   */
  destinationName?: string;
  /** The integration status of the Device Location feature for Sidewalk devices. */
  positioning?: PositioningVariantOidcsr;
  sidewalk?: SidewalkListDevicesForImportInfo;
  /** List of wireless devices in an import task and their onboarding status. */
  importedWirelessDeviceList?: ImportedWirelessDevice[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDevicesForWirelessDeviceImportTaskResponseSchema: Schema<ListDevicesForWirelessDeviceImportTaskResponse> =
  s.object<ListDevicesForWirelessDeviceImportTaskResponse>(
    {
      nextToken: s.optional(s.string()),
      destinationName: s.optional(s.string()),
      positioning: s.optional(s.lazy(() => positioningVariantOidcsrSchema)),
      sidewalk: s.optional(s.lazy(() => sidewalkListDevicesForImportInfoSchema)),
      importedWirelessDeviceList: s.optional(s.array(s.lazy(() => importedWirelessDeviceSchema))),
      _keysMap: {
        nextToken: "NextToken",
        destinationName: "DestinationName",
        positioning: "Positioning",
        sidewalk: "Sidewalk",
        importedWirelessDeviceList: "ImportedWirelessDeviceList",
      },
    },
    { additionalProperties: s.json() },
  );
