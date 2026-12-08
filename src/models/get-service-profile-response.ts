import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanGetServiceProfileInfoSchema,
  type LoRaWanGetServiceProfileInfo,
} from "./lo-ra-wan-get-service-profile-info.js";

export type GetServiceProfileResponse = {
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /** The name of the resource. */
  name?: string;
  /** The ID of the service profile. */
  id?: string;
  loRaWan?: LoRaWanGetServiceProfileInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceProfileResponseSchema: Schema<GetServiceProfileResponse> =
  s.object<GetServiceProfileResponse>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      id: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanGetServiceProfileInfoSchema)),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        id: "Id",
        loRaWan: "LoRaWAN",
      },
    },
    { additionalProperties: s.json() },
  );
