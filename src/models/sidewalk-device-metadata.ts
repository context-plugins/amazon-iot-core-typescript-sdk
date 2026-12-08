import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batteryLevelSchema, type BatteryLevel } from "./battery-level.js";
import { deviceStateSchema, type DeviceState } from "./device-state.js";
import {
  eventAwsIoTOperationsApiSchema,
  type EventAwsIoTOperationsApi,
} from "./event-aws-io-toperations-api.js";

export type SidewalkDeviceMetadata = {
  /** The RSSI value. */
  rssi?: number;
  /** Sidewalk device battery level. */
  batteryLevel?: BatteryLevel;
  /** Sidewalk device status notification. */
  event?: EventAwsIoTOperationsApi;
  /** Device state defines the device status of sidewalk device. */
  deviceState?: DeviceState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkDeviceMetadataSchema: Schema<SidewalkDeviceMetadata> = s.object<SidewalkDeviceMetadata>(
  {
    rssi: s.optional(s.int()),
    batteryLevel: s.optional(s.lazy(() => batteryLevelSchema)),
    event: s.optional(s.lazy(() => eventAwsIoTOperationsApiSchema)),
    deviceState: s.optional(s.lazy(() => deviceStateSchema)),
    _keysMap: {
      rssi: "Rssi",
      batteryLevel: "BatteryLevel",
      event: "Event",
      deviceState: "DeviceState",
    },
  },
  { additionalProperties: s.json() },
);
