import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signingAlgSchema, type SigningAlg } from "./signing-alg.js";

export type CertificateList = {
  /** The certificate chain algorithm provided by sidewalk. */
  signingAlg: SigningAlg;
  /** The value of the chosen sidewalk certificate. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateListSchema: Schema<CertificateList> = s.object<CertificateList>(
  {
    signingAlg: signingAlgSchema,
    value: s.string(),
    _keysMap: {
      signingAlg: "SigningAlg",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
