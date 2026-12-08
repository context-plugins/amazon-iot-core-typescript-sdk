import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { traceContentSchema, type TraceContent } from "./trace-content.js";

export type NetworkAnalyzerConfigurationsRequestUpdateNetworkAnalyzerConfiguration = {
  traceContent?: TraceContent;
  /**
   * Wireless device resources to add to the network analyzer configuration. Provide the
   * WirelessDeviceId of the resource to add in the input array.
   */
  wirelessDevicesToAdd?: string[];
  /**
   * Wireless device resources to remove from the network analyzer configuration. Provide the
   * WirelessDeviceId of the resources to remove in the input array.
   */
  wirelessDevicesToRemove?: string[];
  /**
   * Wireless gateway resources to add to the network analyzer configuration. Provide the
   * WirelessGatewayId of the resource to add in the input array.
   */
  wirelessGatewaysToAdd?: string[];
  /**
   * Wireless gateway resources to remove from the network analyzer configuration. Provide the
   * WirelessGatewayId of the resources to remove in the input array.
   */
  wirelessGatewaysToRemove?: string[];
  description?: string;
  /**
   * Multicast group resources to add to the network analyzer configuration. Provide the
   * MulticastGroupId of the resource to add in the input array.
   */
  multicastGroupsToAdd?: string[];
  /**
   * Multicast group resources to remove from the network analyzer configuration. Provide the
   * MulticastGroupId of the resources to remove in the input array.
   */
  multicastGroupsToRemove?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkAnalyzerConfigurationsRequestUpdateNetworkAnalyzerConfigurationSchema: Schema<NetworkAnalyzerConfigurationsRequestUpdateNetworkAnalyzerConfiguration> =
  s.object<NetworkAnalyzerConfigurationsRequestUpdateNetworkAnalyzerConfiguration>(
    {
      traceContent: s.optional(s.lazy(() => traceContentSchema)),
      wirelessDevicesToAdd: s.optional(s.array(s.string())),
      wirelessDevicesToRemove: s.optional(s.array(s.string())),
      wirelessGatewaysToAdd: s.optional(s.array(s.string())),
      wirelessGatewaysToRemove: s.optional(s.array(s.string())),
      description: s.optional(s.string()),
      multicastGroupsToAdd: s.optional(s.array(s.string())),
      multicastGroupsToRemove: s.optional(s.array(s.string())),
      _keysMap: {
        traceContent: "TraceContent",
        wirelessDevicesToAdd: "WirelessDevicesToAdd",
        wirelessDevicesToRemove: "WirelessDevicesToRemove",
        wirelessGatewaysToAdd: "WirelessGatewaysToAdd",
        wirelessGatewaysToRemove: "WirelessGatewaysToRemove",
        description: "Description",
        multicastGroupsToAdd: "MulticastGroupsToAdd",
        multicastGroupsToRemove: "MulticastGroupsToRemove",
      },
    },
    { additionalProperties: s.json() },
  );
