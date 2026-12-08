import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterThingResponse = {
  /** The certificate data, in PEM format. */
  certificatePem?: string;
  /** ARNs for the generated resources. */
  resourceArns?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerThingResponseSchema: Schema<RegisterThingResponse> = s.object<RegisterThingResponse>(
  {
    certificatePem: s.optional(s.string()),
    resourceArns: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
