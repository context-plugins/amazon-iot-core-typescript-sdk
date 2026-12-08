import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";
import { signingProfileParameterSchema, type SigningProfileParameter } from "./signing-profile-parameter.js";

export type StartSigningJobParameter = {
  signingProfileParameter?: SigningProfileParameter;
  /** The code-signing profile name. */
  signingProfileName?: string;
  destination?: Destination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSigningJobParameterSchema: Schema<StartSigningJobParameter> =
  s.object<StartSigningJobParameter>(
    {
      signingProfileParameter: s.optional(s.lazy(() => signingProfileParameterSchema)),
      signingProfileName: s.optional(s.string()),
      destination: s.optional(s.lazy(() => destinationSchema)),
    },
    { additionalProperties: s.json() },
  );
