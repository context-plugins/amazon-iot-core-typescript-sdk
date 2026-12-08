import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDeviceProfileResponse = {
  /** The Amazon Resource Name of the new resource. */
  arn?: string;
  /** The ID of the new device profile. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDeviceProfileResponseSchema: Schema<CreateDeviceProfileResponse> =
  s.object<CreateDeviceProfileResponse>(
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
