import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiIotwirelessTagSchema, type ApiIotwirelessTag } from "./api-iotwireless-tag.js";
import { loRaWanMulticastSchema, type LoRaWanMulticast } from "./lo-ra-wan-multicast.js";

export type MulticastGroupsRequest = {
  name?: string;
  /** The description of the multicast group. */
  description?: string;
  /**
   * Each resource must have a unique client request token. The client token is used to implement
   * idempotency. It ensures that the request completes no more than one time. If you retry a
   * request with the same token and the same parameters, the request will complete successfully.
   * However, if you try to create a new resource using the same token but different parameters, an
   * HTTP 409 conflict occurs. If you omit this value, AWS SDKs will automatically generate a unique
   * client request. For more information about idempotency, see Ensuring idempotency in Amazon EC2
   * API requests.
   */
  clientRequestToken?: string;
  loRaWan: LoRaWanMulticast;
  tags?: ApiIotwirelessTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastGroupsRequestSchema: Schema<MulticastGroupsRequest> = s.object<MulticastGroupsRequest>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    clientRequestToken: s.optional(s.string()),
    loRaWan: loRaWanMulticastSchema,
    tags: s.optional(s.array(s.lazy(() => apiIotwirelessTagSchema))),
    _keysMap: {
      name: "Name",
      description: "Description",
      clientRequestToken: "ClientRequestToken",
      loRaWan: "LoRaWAN",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
