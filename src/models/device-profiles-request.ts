import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiIotwirelessTagSchema, type ApiIotwirelessTag } from "./api-iotwireless-tag.js";
import { loRaWanDeviceProfileSchema, type LoRaWanDeviceProfile } from "./lo-ra-wan-device-profile.js";

export type DeviceProfilesRequest = {
  /**
   * The name of the new resource. The following special characters aren't accepted: &lt;&gt;^#~$
   */
  name?: string;
  loRaWan?: LoRaWanDeviceProfile;
  /**
   * The tags to attach to the new device profile. Tags are metadata that you can use to manage a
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
  sidewalk?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceProfilesRequestSchema: Schema<DeviceProfilesRequest> = s.object<DeviceProfilesRequest>(
  {
    name: s.optional(s.string()),
    loRaWan: s.optional(s.lazy(() => loRaWanDeviceProfileSchema)),
    tags: s.optional(s.array(s.lazy(() => apiIotwirelessTagSchema))),
    clientRequestToken: s.optional(s.string()),
    sidewalk: s.optional(s.record(s.string(), s.unknown())),
    _keysMap: {
      name: "Name",
      loRaWan: "LoRaWAN",
      tags: "Tags",
      clientRequestToken: "ClientRequestToken",
      sidewalk: "Sidewalk",
    },
  },
  { additionalProperties: s.json() },
);
