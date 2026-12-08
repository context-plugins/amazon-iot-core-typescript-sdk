import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartThingRegistrationTaskResponse = {
  /** The bulk thing provisioning task ID. */
  taskId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startThingRegistrationTaskResponseSchema: Schema<StartThingRegistrationTaskResponse> =
  s.object<StartThingRegistrationTaskResponse>(
    {
      taskId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
