import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether forward error correction is enabled. */
export const Fec = {
  Rose: "ROSE",
  None: "NONE",
} as const;
export type Fec = (typeof Fec)[keyof typeof Fec] | (string & {});

export const fecSchema: EnumSchema<Fec> = s.enumOf<Fec>(Fec);
