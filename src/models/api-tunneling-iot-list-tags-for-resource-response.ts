import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiTunnelingIotTagSchema, type ApiTunnelingIotTag } from "./api-tunneling-iot-tag.js";

export type ApiTunnelingIotListTagsForResourceResponse = {
  /** The tags for the specified resource. */
  tags?: ApiTunnelingIotTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiTunnelingIotListTagsForResourceResponseSchema: Schema<ApiTunnelingIotListTagsForResourceResponse> =
  s.object<ApiTunnelingIotListTagsForResourceResponse>(
    {
      tags: s.optional(s.array(s.lazy(() => apiTunnelingIotTagSchema))),
    },
    { additionalProperties: s.json() },
  );
