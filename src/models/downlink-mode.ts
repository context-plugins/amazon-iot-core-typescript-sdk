import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to send the downlink message in sequential mode or concurrent mode, or to use
 * only the chosen gateways from the previous uplink message transmission.
 */
export const DownlinkMode = {
  Sequential: "SEQUENTIAL",
  Concurrent: "CONCURRENT",
  UsingUplinkGateway: "USING_UPLINK_GATEWAY",
} as const;
export type DownlinkMode = (typeof DownlinkMode)[keyof typeof DownlinkMode] | (string & {});

export const downlinkModeSchema: EnumSchema<DownlinkMode> = s.enumOf<DownlinkMode>(DownlinkMode);
