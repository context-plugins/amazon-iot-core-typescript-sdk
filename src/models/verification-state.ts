import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The verification state of the violation (detect alarm). */
export const VerificationState = {
  FalsePositive: "FALSE_POSITIVE",
  BenignPositive: "BENIGN_POSITIVE",
  TruePositive: "TRUE_POSITIVE",
  Unknown: "UNKNOWN",
} as const;
export type VerificationState = (typeof VerificationState)[keyof typeof VerificationState] | (string & {});

export const verificationStateSchema: EnumSchema<VerificationState> =
  s.enumOf<VerificationState>(VerificationState);
