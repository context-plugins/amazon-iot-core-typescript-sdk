import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The certificate chain algorithm provided by sidewalk. */
export const SigningAlg = {
  Ed25519: "Ed25519",
  P256R1: "P256r1",
} as const;
export type SigningAlg = (typeof SigningAlg)[keyof typeof SigningAlg] | (string & {});

export const signingAlgSchema: EnumSchema<SigningAlg> = s.enumOf<SigningAlg>(SigningAlg);
