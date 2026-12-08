import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of solver used to identify the position of the resource. */
export const SolverType = {
  Gnss: "GNSS",
} as const;
export type SolverType = (typeof SolverType)[keyof typeof SolverType] | (string & {});

export const solverTypeSchema: EnumSchema<SolverType> = s.enumOf<SolverType>(SolverType);
