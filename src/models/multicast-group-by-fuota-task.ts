import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MulticastGroupByFuotaTask = {
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastGroupByFuotaTaskSchema: Schema<MulticastGroupByFuotaTask> =
  s.object<MulticastGroupByFuotaTask>(
    {
      id: s.optional(s.string()),
      _keysMap: {
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
