import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiIotwirelessTagSchema, type ApiIotwirelessTag } from "./api-iotwireless-tag.js";
import { loRaWanGatewaySchema, type LoRaWanGateway } from "./lo-ra-wan-gateway.js";

export type WirelessGatewaysRequest = {
  /**
   * The name of the new resource. The following special characters aren't accepted: &lt;&gt;^#~$
   */
  name?: string;
  /** The description of the new resource. */
  description?: string;
  loRaWan: LoRaWanGateway;
  /**
   * The tags to attach to the new wireless gateway. Tags are metadata that you can use to manage a
   * resource.
   */
  tags?: ApiIotwirelessTag[];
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessGatewaysRequestSchema: Schema<WirelessGatewaysRequest> =
  s.object<WirelessGatewaysRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      loRaWan: loRaWanGatewaySchema,
      tags: s.optional(s.array(s.lazy(() => apiIotwirelessTagSchema))),
      clientRequestToken: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        description: "Description",
        loRaWan: "LoRaWAN",
        tags: "Tags",
        clientRequestToken: "ClientRequestToken",
      },
    },
    { additionalProperties: s.json() },
  );
