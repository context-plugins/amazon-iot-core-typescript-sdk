import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateThingShadowResponse = {
  /** The state information, in JSON format. */
  payload?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateThingShadowResponseSchema: Schema<UpdateThingShadowResponse> =
  s.object<UpdateThingShadowResponse>(
    {
      payload: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
