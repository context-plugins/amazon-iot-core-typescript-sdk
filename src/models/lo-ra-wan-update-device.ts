import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateAbpV10XSchema, type UpdateAbpV10X } from "./update-abp-v10-x.js";
import { updateAbpV11Schema, type UpdateAbpV11 } from "./update-abp-v11.js";
import { updateFPortsSchema, type UpdateFPorts } from "./update-fports.js";

export type LoRaWanUpdateDevice = {
  /** The ID of the device profile for the wireless device. */
  deviceProfileId?: string;
  /** The ID of the service profile. */
  serviceProfileId?: string;
  abpV11?: UpdateAbpV11;
  abpV10X?: UpdateAbpV10X;
  fPorts?: UpdateFPorts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanUpdateDeviceSchema: Schema<LoRaWanUpdateDevice> = s.object<LoRaWanUpdateDevice>(
  {
    deviceProfileId: s.optional(s.string()),
    serviceProfileId: s.optional(s.string()),
    abpV11: s.optional(s.lazy(() => updateAbpV11Schema)),
    abpV10X: s.optional(s.lazy(() => updateAbpV10XSchema)),
    fPorts: s.optional(s.lazy(() => updateFPortsSchema)),
    _keysMap: {
      deviceProfileId: "DeviceProfileId",
      serviceProfileId: "ServiceProfileId",
      abpV11: "AbpV1_1",
      abpV10X: "AbpV1_0_x",
      fPorts: "FPorts",
    },
  },
  { additionalProperties: s.json() },
);
