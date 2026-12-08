import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRegistrationCodeResponse = {
  /** The CA certificate registration code. */
  registrationCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRegistrationCodeResponseSchema: Schema<GetRegistrationCodeResponse> =
  s.object<GetRegistrationCodeResponse>(
    {
      registrationCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
