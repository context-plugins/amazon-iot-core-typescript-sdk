import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingTypesDeprecateRequest = {
  /**
   * Whether to undeprecate a deprecated thing type. If true, the thing type will not be deprecated
   * anymore and you can associate it with things.
   */
  undoDeprecate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingTypesDeprecateRequestSchema: Schema<ThingTypesDeprecateRequest> =
  s.object<ThingTypesDeprecateRequest>(
    {
      undoDeprecate: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
