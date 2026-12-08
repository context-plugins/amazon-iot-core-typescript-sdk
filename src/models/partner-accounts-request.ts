import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiIotwirelessTagSchema, type ApiIotwirelessTag } from "./api-iotwireless-tag.js";
import { sidewalkAccountInfoSchema, type SidewalkAccountInfo } from "./sidewalk-account-info.js";

export type PartnerAccountsRequest = {
  sidewalk: SidewalkAccountInfo;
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
  /**
   * The tags to attach to the specified resource. Tags are metadata that you can use to manage a
   * resource.
   */
  tags?: ApiIotwirelessTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partnerAccountsRequestSchema: Schema<PartnerAccountsRequest> = s.object<PartnerAccountsRequest>(
  {
    sidewalk: sidewalkAccountInfoSchema,
    clientRequestToken: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => apiIotwirelessTagSchema))),
    _keysMap: {
      sidewalk: "Sidewalk",
      clientRequestToken: "ClientRequestToken",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
