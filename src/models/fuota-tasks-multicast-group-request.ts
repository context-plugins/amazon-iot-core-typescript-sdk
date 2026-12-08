import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FuotaTasksMulticastGroupRequest = {
  multicastGroupId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fuotaTasksMulticastGroupRequestSchema: Schema<FuotaTasksMulticastGroupRequest> =
  s.object<FuotaTasksMulticastGroupRequest>(
    {
      multicastGroupId: s.string(),
      _keysMap: {
        multicastGroupId: "MulticastGroupId",
      },
    },
    { additionalProperties: s.json() },
  );
