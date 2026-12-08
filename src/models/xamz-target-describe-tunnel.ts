import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTunnel = {
  IoTSecuredTunnelingDescribeTunnel: "IoTSecuredTunneling.DescribeTunnel",
} as const;
export type XAmzTargetDescribeTunnel =
  | (typeof XAmzTargetDescribeTunnel)[keyof typeof XAmzTargetDescribeTunnel]
  | (string & {});

export const xAmzTargetDescribeTunnelSchema: EnumSchema<XAmzTargetDescribeTunnel> =
  s.enumOf<XAmzTargetDescribeTunnel>(XAmzTargetDescribeTunnel);
