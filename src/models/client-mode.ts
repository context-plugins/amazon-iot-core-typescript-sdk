import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The mode of the client that will use the client token, which can be either the source or
 * destination, or both source and destination.
 */
export const ClientMode = {
  Source: "SOURCE",
  Destination: "DESTINATION",
  All: "ALL",
} as const;
export type ClientMode = (typeof ClientMode)[keyof typeof ClientMode] | (string & {});

export const clientModeSchema: EnumSchema<ClientMode> = s.enumOf<ClientMode>(ClientMode);
