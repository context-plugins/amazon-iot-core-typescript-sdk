import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  verificationStateAwsIoTViolationsApiSchema,
  type VerificationStateAwsIoTViolationsApi,
} from "./verification-state-aws-io-tviolations-api.js";

export type ViolationsVerificationStateRequest = {
  /** The verification state of the violation. */
  verificationState: VerificationStateAwsIoTViolationsApi;
  /** The description of the verification state of the violation (detect alarm). */
  verificationStateDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const violationsVerificationStateRequestSchema: Schema<ViolationsVerificationStateRequest> =
  s.object<ViolationsVerificationStateRequest>(
    {
      verificationState: verificationStateAwsIoTViolationsApiSchema,
      verificationStateDescription: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
