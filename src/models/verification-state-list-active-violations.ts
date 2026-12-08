import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const VerificationStateListActiveViolations = {
  FalsePositive: "FALSE_POSITIVE",
  BenignPositive: "BENIGN_POSITIVE",
  TruePositive: "TRUE_POSITIVE",
  Unknown: "UNKNOWN",
} as const;
export type VerificationStateListActiveViolations =
  | (typeof VerificationStateListActiveViolations)[keyof typeof VerificationStateListActiveViolations]
  | (string & {});

export const verificationStateListActiveViolationsSchema: EnumSchema<VerificationStateListActiveViolations> =
  s.enumOf<VerificationStateListActiveViolations>(VerificationStateListActiveViolations);
