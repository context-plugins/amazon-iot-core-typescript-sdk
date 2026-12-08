import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendDirectMessageResponse = {
  /** The status message indicating the result of the operation. */
  message?: string;
  /**
   * A unique identifier for the request. Include this value when contacting Amazon Web Services
   * Support for troubleshooting.
   */
  traceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendDirectMessageResponseSchema: Schema<SendDirectMessageResponse> =
  s.object<SendDirectMessageResponse>(
    {
      message: s.optional(s.string()),
      traceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
