import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributePayloadSchema, type AttributePayload } from "./attribute-payload.js";

export type ThingsRequestUpdateThing = {
  /** The name of the thing type. */
  thingTypeName?: string;
  attributePayload?: AttributePayload;
  /**
   * The expected version of the thing record in the registry. If the version of the record in the
   * registry does not match the expected version specified in the request, the UpdateThing request
   * is rejected with a VersionConflictException.
   */
  expectedVersion?: number;
  /** Remove a thing type association. If true, the association is removed. */
  removeThingType?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingsRequestUpdateThingSchema: Schema<ThingsRequestUpdateThing> =
  s.object<ThingsRequestUpdateThing>(
    {
      thingTypeName: s.optional(s.string()),
      attributePayload: s.optional(s.lazy(() => attributePayloadSchema)),
      expectedVersion: s.optional(s.int()),
      removeThingType: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
