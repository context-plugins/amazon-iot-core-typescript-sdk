import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiIotdeviceadvisorListTagsForResourceResponse = {
  /** The tags attached to the IoT Device Advisor resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiIotdeviceadvisorListTagsForResourceResponseSchema: Schema<ApiIotdeviceadvisorListTagsForResourceResponse> =
  s.object<ApiIotdeviceadvisorListTagsForResourceResponse>(
    {
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
