import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abpV10XSchema, type AbpV10X } from "./abp-v10-x.js";
import { abpV11Schema, type AbpV11 } from "./abp-v11.js";
import { fPortsSchema, type FPorts } from "./fports.js";
import { otaaV10XSchema, type OtaaV10X } from "./otaa-v10-x.js";
import { otaaV11Schema, type OtaaV11 } from "./otaa-v11.js";

export type LoRaWanDevice = {
  /** The DevEUI value. */
  devEui?: string;
  /** The ID of the device profile for the new wireless device. */
  deviceProfileId?: string;
  /** The ID of the service profile. */
  serviceProfileId?: string;
  otaaV11?: OtaaV11;
  otaaV10X?: OtaaV10X;
  abpV11?: AbpV11;
  abpV10X?: AbpV10X;
  fPorts?: FPorts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanDeviceSchema: Schema<LoRaWanDevice> = s.object<LoRaWanDevice>(
  {
    devEui: s.optional(s.string()),
    deviceProfileId: s.optional(s.string()),
    serviceProfileId: s.optional(s.string()),
    otaaV11: s.optional(s.lazy(() => otaaV11Schema)),
    otaaV10X: s.optional(s.lazy(() => otaaV10XSchema)),
    abpV11: s.optional(s.lazy(() => abpV11Schema)),
    abpV10X: s.optional(s.lazy(() => abpV10XSchema)),
    fPorts: s.optional(s.lazy(() => fPortsSchema)),
    _keysMap: {
      devEui: "DevEui",
      deviceProfileId: "DeviceProfileId",
      serviceProfileId: "ServiceProfileId",
      otaaV11: "OtaaV1_1",
      otaaV10X: "OtaaV1_0_x",
      abpV11: "AbpV1_1",
      abpV10X: "AbpV1_0_x",
      fPorts: "FPorts",
    },
  },
  { additionalProperties: s.json() },
);
