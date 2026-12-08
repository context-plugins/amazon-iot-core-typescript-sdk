import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkAnalyzerConfigurationsSchema,
  type NetworkAnalyzerConfigurations,
} from "./network-analyzer-configurations.js";

export type ListNetworkAnalyzerConfigurationsResponse = {
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** The list of network analyzer configurations. */
  networkAnalyzerConfigurationList?: NetworkAnalyzerConfigurations[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkAnalyzerConfigurationsResponseSchema: Schema<ListNetworkAnalyzerConfigurationsResponse> =
  s.object<ListNetworkAnalyzerConfigurationsResponse>(
    {
      nextToken: s.optional(s.string()),
      networkAnalyzerConfigurationList: s.optional(
        s.array(s.lazy(() => networkAnalyzerConfigurationsSchema)),
      ),
      _keysMap: {
        nextToken: "NextToken",
        networkAnalyzerConfigurationList: "NetworkAnalyzerConfigurationList",
      },
    },
    { additionalProperties: s.json() },
  );
