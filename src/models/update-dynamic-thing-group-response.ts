import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDynamicThingGroupResponse = {
  /** The dynamic thing group version. */
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDynamicThingGroupResponseSchema: Schema<UpdateDynamicThingGroupResponse> =
  s.object<UpdateDynamicThingGroupResponse>(
    {
      version: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
