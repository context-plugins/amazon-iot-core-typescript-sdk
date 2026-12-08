import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateServiceProfileResponse = {
  /** The Amazon Resource Name of the new resource. */
  arn?: string;
  /** The ID of the new service profile. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createServiceProfileResponseSchema: Schema<CreateServiceProfileResponse> =
  s.object<CreateServiceProfileResponse>(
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
