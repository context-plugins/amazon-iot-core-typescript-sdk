import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const VerificationStateListViolationEvents = {
  FalsePositive: "FALSE_POSITIVE",
  BenignPositive: "BENIGN_POSITIVE",
  TruePositive: "TRUE_POSITIVE",
  Unknown: "UNKNOWN",
} as const;
export type VerificationStateListViolationEvents =
  | (typeof VerificationStateListViolationEvents)[keyof typeof VerificationStateListViolationEvents]
  | (string & {});

export const verificationStateListViolationEventsSchema: EnumSchema<VerificationStateListViolationEvents> =
  s.enumOf<VerificationStateListViolationEvents>(VerificationStateListViolationEvents);
