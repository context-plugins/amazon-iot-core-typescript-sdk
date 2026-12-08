import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateThingTypeResponse = {
  /** The name of the thing type. */
  thingTypeName?: string;
  /** The Amazon Resource Name (ARN) of the thing type. */
  thingTypeArn?: string;
  /** The thing type ID. */
  thingTypeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createThingTypeResponseSchema: Schema<CreateThingTypeResponse> =
  s.object<CreateThingTypeResponse>(
    {
      thingTypeName: s.optional(s.string()),
      thingTypeArn: s.optional(s.string()),
      thingTypeId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
