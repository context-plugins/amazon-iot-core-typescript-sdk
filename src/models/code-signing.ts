import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customCodeSigningSchema, type CustomCodeSigning } from "./custom-code-signing.js";
import {
  startSigningJobParameterSchema,
  type StartSigningJobParameter,
} from "./start-signing-job-parameter.js";

export type CodeSigning = {
  /** The ID of the AWSSignerJob which was created to sign the file. */
  awsSignerJobId?: string;
  startSigningJobParameter?: StartSigningJobParameter;
  customCodeSigning?: CustomCodeSigning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeSigningSchema: Schema<CodeSigning> = s.object<CodeSigning>(
  {
    awsSignerJobId: s.optional(s.string()),
    startSigningJobParameter: s.optional(s.lazy(() => startSigningJobParameterSchema)),
    customCodeSigning: s.optional(s.lazy(() => customCodeSigningSchema)),
  },
  { additionalProperties: s.json() },
);
