import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFuotaTaskResponse = {
  arn?: string;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFuotaTaskResponseSchema: Schema<CreateFuotaTaskResponse> =
  s.object<CreateFuotaTaskResponse>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
