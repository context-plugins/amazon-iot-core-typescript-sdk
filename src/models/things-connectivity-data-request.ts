import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingsConnectivityDataRequest = {
  /**
   * Specifies if socket information (sourcePort, targetPort, sourceIp, targetIp, vpcEndpointId)
   * should be included in the GetThingConnectivityData response. Set to true to include socket
   * information. Set to false to omit socket information. By default, this is set to false.
   */
  includeSocketInformation?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingsConnectivityDataRequestSchema: Schema<ThingsConnectivityDataRequest> =
  s.object<ThingsConnectivityDataRequest>(
    {
      includeSocketInformation: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
