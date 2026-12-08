import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetOpenTunnel = {
  IoTSecuredTunnelingOpenTunnel: "IoTSecuredTunneling.OpenTunnel",
} as const;
export type XAmzTargetOpenTunnel =
  | (typeof XAmzTargetOpenTunnel)[keyof typeof XAmzTargetOpenTunnel]
  | (string & {});

export const xAmzTargetOpenTunnelSchema: EnumSchema<XAmzTargetOpenTunnel> =
  s.enumOf<XAmzTargetOpenTunnel>(XAmzTargetOpenTunnel);
