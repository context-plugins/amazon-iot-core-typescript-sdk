import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceProfile = {
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /** The name of the resource. */
  name?: string;
  /** The ID of the service profile. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceProfileSchema: Schema<ServiceProfile> = s.object<ServiceProfile>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
