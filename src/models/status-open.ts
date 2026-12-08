import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a tunnel. Valid values are: Open and Closed. */
export const StatusOpen = {
  Open: "OPEN",
  Closed: "CLOSED",
} as const;
export type StatusOpen = (typeof StatusOpen)[keyof typeof StatusOpen] | (string & {});

export const statusOpenSchema: EnumSchema<StatusOpen> = s.enumOf<StatusOpen>(StatusOpen);
