import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRotateTunnelAccessToken = {
  IoTSecuredTunnelingRotateTunnelAccessToken: "IoTSecuredTunneling.RotateTunnelAccessToken",
} as const;
export type XAmzTargetRotateTunnelAccessToken =
  | (typeof XAmzTargetRotateTunnelAccessToken)[keyof typeof XAmzTargetRotateTunnelAccessToken]
  | (string & {});

export const xAmzTargetRotateTunnelAccessTokenSchema: EnumSchema<XAmzTargetRotateTunnelAccessToken> =
  s.enumOf<XAmzTargetRotateTunnelAccessToken>(XAmzTargetRotateTunnelAccessToken);
