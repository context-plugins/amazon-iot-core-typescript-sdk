import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdentifierType = {
  PartnerAccountId: "PartnerAccountId",
  DevEui: "DevEui",
  GatewayEui: "GatewayEui",
  WirelessDeviceId: "WirelessDeviceId",
  WirelessGatewayId: "WirelessGatewayId",
} as const;
export type IdentifierType = (typeof IdentifierType)[keyof typeof IdentifierType] | (string & {});

export const identifierTypeSchema: EnumSchema<IdentifierType> = s.enumOf<IdentifierType>(IdentifierType);
