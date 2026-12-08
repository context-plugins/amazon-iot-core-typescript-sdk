import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multicastWirelessMetadataSchema,
  type MulticastWirelessMetadata,
} from "./multicast-wireless-metadata.js";

export type MulticastGroupsDataRequest = {
  payloadData: string;
  wirelessMetadata: MulticastWirelessMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastGroupsDataRequestSchema: Schema<MulticastGroupsDataRequest> =
  s.object<MulticastGroupsDataRequest>(
    {
      payloadData: s.string(),
      wirelessMetadata: multicastWirelessMetadataSchema,
      _keysMap: {
        payloadData: "PayloadData",
        wirelessMetadata: "WirelessMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
