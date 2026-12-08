import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { defaultLogLevelSchema, type DefaultLogLevel } from "./default-log-level.js";
import { fuotaTaskLogOptionSchema, type FuotaTaskLogOption } from "./fuota-task-log-option.js";
import { wirelessDeviceLogOptionSchema, type WirelessDeviceLogOption } from "./wireless-device-log-option.js";
import {
  wirelessGatewayLogOptionSchema,
  type WirelessGatewayLogOption,
} from "./wireless-gateway-log-option.js";

export type GetLogLevelsByResourceTypesResponse = {
  defaultLogLevel?: DefaultLogLevel;
  wirelessGatewayLogOptions?: WirelessGatewayLogOption[];
  wirelessDeviceLogOptions?: WirelessDeviceLogOption[];
  fuotaTaskLogOptions?: FuotaTaskLogOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogLevelsByResourceTypesResponseSchema: Schema<GetLogLevelsByResourceTypesResponse> =
  s.object<GetLogLevelsByResourceTypesResponse>(
    {
      defaultLogLevel: s.optional(s.lazy(() => defaultLogLevelSchema)),
      wirelessGatewayLogOptions: s.optional(s.array(s.lazy(() => wirelessGatewayLogOptionSchema))),
      wirelessDeviceLogOptions: s.optional(s.array(s.lazy(() => wirelessDeviceLogOptionSchema))),
      fuotaTaskLogOptions: s.optional(s.array(s.lazy(() => fuotaTaskLogOptionSchema))),
      _keysMap: {
        defaultLogLevel: "DefaultLogLevel",
        wirelessGatewayLogOptions: "WirelessGatewayLogOptions",
        wirelessDeviceLogOptions: "WirelessDeviceLogOptions",
        fuotaTaskLogOptions: "FuotaTaskLogOptions",
      },
    },
    { additionalProperties: s.json() },
  );
