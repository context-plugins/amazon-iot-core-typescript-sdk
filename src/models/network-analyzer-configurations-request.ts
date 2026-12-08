import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiIotwirelessTagSchema, type ApiIotwirelessTag } from "./api-iotwireless-tag.js";
import { traceContentSchema, type TraceContent } from "./trace-content.js";

export type NetworkAnalyzerConfigurationsRequest = {
  name: string;
  traceContent?: TraceContent;
  /**
   * Wireless device resources to add to the network analyzer configuration. Provide the
   * WirelessDeviceId of the resource to add in the input array.
   */
  wirelessDevices?: string[];
  /**
   * Wireless gateway resources to add to the network analyzer configuration. Provide the
   * WirelessGatewayId of the resource to add in the input array.
   */
  wirelessGateways?: string[];
  description?: string;
  tags?: ApiIotwirelessTag[];
  clientRequestToken?: string;
  /**
   * Multicast Group resources to add to the network analyzer configruation. Provide the
   * MulticastGroupId of the resource to add in the input array.
   */
  multicastGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkAnalyzerConfigurationsRequestSchema: Schema<NetworkAnalyzerConfigurationsRequest> =
  s.object<NetworkAnalyzerConfigurationsRequest>(
    {
      name: s.string(),
      traceContent: s.optional(s.lazy(() => traceContentSchema)),
      wirelessDevices: s.optional(s.array(s.string())),
      wirelessGateways: s.optional(s.array(s.string())),
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => apiIotwirelessTagSchema))),
      clientRequestToken: s.optional(s.string()),
      multicastGroups: s.optional(s.array(s.string())),
      _keysMap: {
        name: "Name",
        traceContent: "TraceContent",
        wirelessDevices: "WirelessDevices",
        wirelessGateways: "WirelessGateways",
        description: "Description",
        tags: "Tags",
        clientRequestToken: "ClientRequestToken",
        multicastGroups: "MulticastGroups",
      },
    },
    { additionalProperties: s.json() },
  );
