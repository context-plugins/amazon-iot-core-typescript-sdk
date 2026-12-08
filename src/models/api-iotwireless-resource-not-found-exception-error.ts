import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiIotwirelessResourceNotFoundExceptionError = {
  message?: string;
  /** Id of the not found resource. */
  resourceId?: string;
  /** Type of the font found resource. */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiIotwirelessResourceNotFoundExceptionErrorSchema: Schema<ApiIotwirelessResourceNotFoundExceptionError> =
  s.object<ApiIotwirelessResourceNotFoundExceptionError>(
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
