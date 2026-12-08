import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiIotwirelessConflictException = {
  message?: string;
  /** Id of the resource in the conflicting operation. */
  resourceId?: string;
  /** Type of the resource in the conflicting operation. */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiIotwirelessConflictExceptionSchema: Schema<ApiIotwirelessConflictException> =
  s.object<ApiIotwirelessConflictException>(
    {
      message: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
