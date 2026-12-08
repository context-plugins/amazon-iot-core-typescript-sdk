import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The connection status of the wireless gateway. */
export const ConnectionStatus = {
  Connected: "Connected",
  Disconnected: "Disconnected",
} as const;
export type ConnectionStatus = (typeof ConnectionStatus)[keyof typeof ConnectionStatus] | (string & {});

export const connectionStatusSchema: EnumSchema<ConnectionStatus> =
  s.enumOf<ConnectionStatus>(ConnectionStatus);
