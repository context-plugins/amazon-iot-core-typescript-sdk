import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SigV4Authorization = {
  /** The signing region. */
  signingRegion: string;
  /** The service name to use while signing with Sig V4. */
  serviceName: string;
  /** The ARN of the signing role. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sigV4AuthorizationSchema: Schema<SigV4Authorization> = s.object<SigV4Authorization>(
  {
    signingRegion: s.string(),
    serviceName: s.string(),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
