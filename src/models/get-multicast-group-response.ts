import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanMulticastGetSchema, type LoRaWanMulticastGet } from "./lo-ra-wan-multicast-get.js";

export type GetMulticastGroupResponse = {
  arn?: string;
  id?: string;
  name?: string;
  description?: string;
  status?: string;
  loRaWan?: LoRaWanMulticastGet;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMulticastGroupResponseSchema: Schema<GetMulticastGroupResponse> =
  s.object<GetMulticastGroupResponse>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanMulticastGetSchema)),
      createdAt: s.optional(s.dateTime()),
      _keysMap: {
        arn: "Arn",
        id: "Id",
        name: "Name",
        description: "Description",
        status: "Status",
        loRaWan: "LoRaWAN",
        createdAt: "CreatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
