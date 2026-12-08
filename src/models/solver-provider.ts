import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The vendor of the positioning solver. */
export const SolverProvider = {
  Semtech: "Semtech",
} as const;
export type SolverProvider = (typeof SolverProvider)[keyof typeof SolverProvider] | (string & {});

export const solverProviderSchema: EnumSchema<SolverProvider> = s.enumOf<SolverProvider>(SolverProvider);
