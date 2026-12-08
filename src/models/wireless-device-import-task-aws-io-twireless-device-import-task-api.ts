import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  positioningVariantOidcsrSchema,
  type PositioningVariantOidcsr,
} from "./positioning-variant-oidcsr.js";
import {
  sidewalkGetStartImportInfoSchema,
  type SidewalkGetStartImportInfo,
} from "./sidewalk-get-start-import-info.js";
import {
  statusWirelessDeviceImportTaskSchema,
  type StatusWirelessDeviceImportTask,
} from "./status-wireless-device-import-task.js";

export type WirelessDeviceImportTaskAwsIoTWirelessDeviceImportTaskApi = {
  /** The ID of the wireless device import task. */
  id?: string;
  /** The ARN (Amazon Resource Name) of the wireless device import task. */
  arn?: string;
  /**
   * The name of the Sidewalk destination that that describes the IoT rule to route messages from
   * the device in the import task that will be onboarded to AWS IoT Wireless
   */
  destinationName?: string;
  /** The integration status of the Device Location feature for Sidewalk devices. */
  positioning?: PositioningVariantOidcsr;
  sidewalk?: SidewalkGetStartImportInfo;
  /** The time at which the import task was created. */
  creationTime?: Date;
  /** The status information of the wireless device import task. */
  status?: StatusWirelessDeviceImportTask;
  /** The reason that provides additional information about the import task status. */
  statusReason?: string;
  /**
   * The summary information of count of wireless devices that are waiting for the control log to be
   * added to an import task.
   */
  initializedImportedDeviceCount?: number;
  /**
   * The summary information of count of wireless devices in an import task that are waiting in the
   * queue to be onboarded.
   */
  pendingImportedDeviceCount?: number;
  /**
   * The summary information of count of wireless devices in an import task that have been onboarded
   * to the import task.
   */
  onboardedImportedDeviceCount?: number;
  /**
   * The summary information of count of wireless devices in an import task that failed to onboarded
   * to the import task.
   */
  failedImportedDeviceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessDeviceImportTaskAwsIoTWirelessDeviceImportTaskApiSchema: Schema<WirelessDeviceImportTaskAwsIoTWirelessDeviceImportTaskApi> =
  s.object<WirelessDeviceImportTaskAwsIoTWirelessDeviceImportTaskApi>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      destinationName: s.optional(s.string()),
      positioning: s.optional(s.lazy(() => positioningVariantOidcsrSchema)),
      sidewalk: s.optional(s.lazy(() => sidewalkGetStartImportInfoSchema)),
      creationTime: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusWirelessDeviceImportTaskSchema)),
      statusReason: s.optional(s.string()),
      initializedImportedDeviceCount: s.optional(s.int()),
      pendingImportedDeviceCount: s.optional(s.int()),
      onboardedImportedDeviceCount: s.optional(s.int()),
      failedImportedDeviceCount: s.optional(s.int()),
      _keysMap: {
        id: "Id",
        arn: "Arn",
        destinationName: "DestinationName",
        positioning: "Positioning",
        sidewalk: "Sidewalk",
        creationTime: "CreationTime",
        status: "Status",
        statusReason: "StatusReason",
        initializedImportedDeviceCount: "InitializedImportedDeviceCount",
        pendingImportedDeviceCount: "PendingImportedDeviceCount",
        onboardedImportedDeviceCount: "OnboardedImportedDeviceCount",
        failedImportedDeviceCount: "FailedImportedDeviceCount",
      },
    },
    { additionalProperties: s.json() },
  );
