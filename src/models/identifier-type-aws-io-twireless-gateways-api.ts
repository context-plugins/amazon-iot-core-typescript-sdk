import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdentifierTypeAwsIoTWirelessGatewaysApi = {
  GatewayEui: "GatewayEui",
  WirelessGatewayId: "WirelessGatewayId",
  ThingName: "ThingName",
} as const;
export type IdentifierTypeAwsIoTWirelessGatewaysApi =
  | (typeof IdentifierTypeAwsIoTWirelessGatewaysApi)[keyof typeof IdentifierTypeAwsIoTWirelessGatewaysApi]
  | (string & {});

export const identifierTypeAwsIoTWirelessGatewaysApiSchema: EnumSchema<IdentifierTypeAwsIoTWirelessGatewaysApi> =
  s.enumOf<IdentifierTypeAwsIoTWirelessGatewaysApi>(IdentifierTypeAwsIoTWirelessGatewaysApi);
