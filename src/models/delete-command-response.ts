import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCommandResponse = {
  /**
   * The status code for the command deletion request. The status code is in the 200 range for a
   * successful request. If the command hasn't been deprecated, or has been deprecated for a
   * duration that is shorter than the maximum time out duration of 12 hours, when calling the
   * DeleteCommand request, the deletion will be scheduled and a 202 status code will be returned.
   * While the command is being deleted, it will be in a pendingDeletion state. Once the time out
   * duration has been reached, the command will be permanently removed from your account. If the
   * command has been deprecated for a duration that is
   */
  statusCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCommandResponseSchema: Schema<DeleteCommandResponse> = s.object<DeleteCommandResponse>(
  {
    statusCode: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
