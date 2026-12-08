import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiIotwirelessTagSchema, type ApiIotwirelessTag } from "./api-iotwireless-tag.js";

export type MulticastGroupsBulkRequest = {
  queryString?: string;
  tags?: ApiIotwirelessTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastGroupsBulkRequestSchema: Schema<MulticastGroupsBulkRequest> =
  s.object<MulticastGroupsBulkRequest>(
    {
      queryString: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => apiIotwirelessTagSchema))),
      _keysMap: {
        queryString: "QueryString",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
