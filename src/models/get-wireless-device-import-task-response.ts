import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  positioningAwsIoTWirelessDeviceImportTaskApiSchema,
  type PositioningAwsIoTWirelessDeviceImportTaskApi,
} from "./positioning-aws-io-twireless-device-import-task-api.js";
import {
  sidewalkGetStartImportInfoSchema,
  type SidewalkGetStartImportInfo,
} from "./sidewalk-get-start-import-info.js";
import {
  statusAwsIoTWirelessDeviceImportTaskApiSchema,
  type StatusAwsIoTWirelessDeviceImportTaskApi,
} from "./status-aws-io-twireless-device-import-task-api.js";

export type GetWirelessDeviceImportTaskResponse = {
  /** The identifier of the import task for which information is retrieved. */
  id?: string;
  /** The ARN (Amazon Resource Name) of the import task. */
  arn?: string;
  /** The name of the destination that's assigned to the wireless devices in the import task. */
  destinationName?: string;
  /** The integration status of the Device Location feature for LoRaWAN and Sidewalk devices. */
  positioning?: PositioningAwsIoTWirelessDeviceImportTaskApi;
  sidewalk?: SidewalkGetStartImportInfo;
  /** The time at which the import task was created. */
  creationTime?: Date;
  /** The import task status. */
  status?: StatusAwsIoTWirelessDeviceImportTaskApi;
  /**
   * The reason for the provided status information, such as a validation error that causes the
   * import task to fail.
   */
  statusReason?: string;
  /**
   * The number of devices in the import task that are waiting for the control log to start
   * processing.
   */
  initializedImportedDeviceCount?: number;
  /**
   * The number of devices in the import task that are waiting in the import task queue to be
   * onboarded.
   */
  pendingImportedDeviceCount?: number;
  /** The number of devices in the import task that have been onboarded to the import task. */
  onboardedImportedDeviceCount?: number;
  /** The number of devices in the import task that failed to onboard to the import task. */
  failedImportedDeviceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWirelessDeviceImportTaskResponseSchema: Schema<GetWirelessDeviceImportTaskResponse> =
  s.object<GetWirelessDeviceImportTaskResponse>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      destinationName: s.optional(s.string()),
      positioning: s.optional(s.lazy(() => positioningAwsIoTWirelessDeviceImportTaskApiSchema)),
      sidewalk: s.optional(s.lazy(() => sidewalkGetStartImportInfoSchema)),
      creationTime: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusAwsIoTWirelessDeviceImportTaskApiSchema)),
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
