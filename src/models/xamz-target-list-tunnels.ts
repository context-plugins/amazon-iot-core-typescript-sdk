import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTunnels = {
  IoTSecuredTunnelingListTunnels: "IoTSecuredTunneling.ListTunnels",
} as const;
export type XAmzTargetListTunnels =
  | (typeof XAmzTargetListTunnels)[keyof typeof XAmzTargetListTunnels]
  | (string & {});

export const xAmzTargetListTunnelsSchema: EnumSchema<XAmzTargetListTunnels> =
  s.enumOf<XAmzTargetListTunnels>(XAmzTargetListTunnels);
