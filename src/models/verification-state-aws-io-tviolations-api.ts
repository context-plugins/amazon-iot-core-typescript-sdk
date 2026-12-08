import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The verification state of the violation. */
export const VerificationStateAwsIoTViolationsApi = {
  FalsePositive: "FALSE_POSITIVE",
  BenignPositive: "BENIGN_POSITIVE",
  TruePositive: "TRUE_POSITIVE",
  Unknown: "UNKNOWN",
} as const;
export type VerificationStateAwsIoTViolationsApi =
  | (typeof VerificationStateAwsIoTViolationsApi)[keyof typeof VerificationStateAwsIoTViolationsApi]
  | (string & {});

export const verificationStateAwsIoTViolationsApiSchema: EnumSchema<VerificationStateAwsIoTViolationsApi> =
  s.enumOf<VerificationStateAwsIoTViolationsApi>(VerificationStateAwsIoTViolationsApi);
