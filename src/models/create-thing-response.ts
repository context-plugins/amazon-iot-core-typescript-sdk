import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateThingResponse = {
  /** The name of the new thing. */
  thingName?: string;
  /** The ARN of the new thing. */
  thingArn?: string;
  /** The thing ID. */
  thingId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createThingResponseSchema: Schema<CreateThingResponse> = s.object<CreateThingResponse>(
  {
    thingName: s.optional(s.string()),
    thingArn: s.optional(s.string()),
    thingId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
