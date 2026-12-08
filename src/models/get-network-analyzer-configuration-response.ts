import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { traceContentSchema, type TraceContent } from "./trace-content.js";

export type GetNetworkAnalyzerConfigurationResponse = {
  traceContent?: TraceContent;
  /**
   * List of wireless device resources that have been added to the network analyzer configuration.
   */
  wirelessDevices?: string[];
  /**
   * List of wireless gateway resources that have been added to the network analyzer configuration.
   */
  wirelessGateways?: string[];
  description?: string;
  /** The Amazon Resource Name of the new resource. */
  arn?: string;
  name?: string;
  /**
   * List of multicast group resources that have been added to the network analyzer configuration.
   */
  multicastGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNetworkAnalyzerConfigurationResponseSchema: Schema<GetNetworkAnalyzerConfigurationResponse> =
  s.object<GetNetworkAnalyzerConfigurationResponse>(
    {
      traceContent: s.optional(s.lazy(() => traceContentSchema)),
      wirelessDevices: s.optional(s.array(s.string())),
      wirelessGateways: s.optional(s.array(s.string())),
      description: s.optional(s.string()),
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      multicastGroups: s.optional(s.array(s.string())),
      _keysMap: {
        traceContent: "TraceContent",
        wirelessDevices: "WirelessDevices",
        wirelessGateways: "WirelessGateways",
        description: "Description",
        arn: "Arn",
        name: "Name",
        multicastGroups: "MulticastGroups",
      },
    },
    { additionalProperties: s.json() },
  );
