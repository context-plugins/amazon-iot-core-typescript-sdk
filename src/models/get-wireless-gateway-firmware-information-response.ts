import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanGatewayCurrentVersionSchema,
  type LoRaWanGatewayCurrentVersion,
} from "./lo-ra-wan-gateway-current-version.js";

export type GetWirelessGatewayFirmwareInformationResponse = {
  loRaWan?: LoRaWanGatewayCurrentVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWirelessGatewayFirmwareInformationResponseSchema: Schema<GetWirelessGatewayFirmwareInformationResponse> =
  s.object<GetWirelessGatewayFirmwareInformationResponse>(
    {
      loRaWan: s.optional(s.lazy(() => loRaWanGatewayCurrentVersionSchema)),
      _keysMap: {
        loRaWan: "LoRaWAN",
      },
    },
    { additionalProperties: s.json() },
  );
