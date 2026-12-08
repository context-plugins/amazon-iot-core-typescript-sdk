import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanDeviceProfileSchema, type LoRaWanDeviceProfile } from "./lo-ra-wan-device-profile.js";
import {
  sidewalkGetDeviceProfileSchema,
  type SidewalkGetDeviceProfile,
} from "./sidewalk-get-device-profile.js";

export type GetDeviceProfileResponse = {
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /** The name of the resource. */
  name?: string;
  /** The ID of the device profile. */
  id?: string;
  loRaWan?: LoRaWanDeviceProfile;
  sidewalk?: SidewalkGetDeviceProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeviceProfileResponseSchema: Schema<GetDeviceProfileResponse> =
  s.object<GetDeviceProfileResponse>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      id: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanDeviceProfileSchema)),
      sidewalk: s.optional(s.lazy(() => sidewalkGetDeviceProfileSchema)),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        id: "Id",
        loRaWan: "LoRaWAN",
        sidewalk: "Sidewalk",
      },
    },
    { additionalProperties: s.json() },
  );
