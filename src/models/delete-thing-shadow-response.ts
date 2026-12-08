import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteThingShadowResponse = {
  /** The state information, in JSON format. */
  payload: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteThingShadowResponseSchema: Schema<DeleteThingShadowResponse> =
  s.object<DeleteThingShadowResponse>(
    {
      payload: s.string(),
    },
    { additionalProperties: s.json() },
  );
