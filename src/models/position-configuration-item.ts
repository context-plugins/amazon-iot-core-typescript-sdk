import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positionSolverDetailsSchema, type PositionSolverDetails } from "./position-solver-details.js";
import {
  resourceTypeAwsIoTPositionConfigurationsApiSchema,
  type ResourceTypeAwsIoTPositionConfigurationsApi,
} from "./resource-type-aws-io-tposition-configurations-api.js";

export type PositionConfigurationItem = {
  /** Resource identifier for the position configuration. */
  resourceIdentifier?: string;
  /** Resource type of the resource for the position configuration. */
  resourceType?: ResourceTypeAwsIoTPositionConfigurationsApi;
  solvers?: PositionSolverDetails;
  /**
   * The position data destination that describes the AWS IoT rule that processes the device's
   * position data for use by AWS IoT Core for LoRaWAN.
   */
  destination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionConfigurationItemSchema: Schema<PositionConfigurationItem> =
  s.object<PositionConfigurationItem>(
    {
      resourceIdentifier: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeAwsIoTPositionConfigurationsApiSchema)),
      solvers: s.optional(s.lazy(() => positionSolverDetailsSchema)),
      destination: s.optional(s.string()),
      _keysMap: {
        resourceIdentifier: "ResourceIdentifier",
        resourceType: "ResourceType",
        solvers: "Solvers",
        destination: "Destination",
      },
    },
    { additionalProperties: s.json() },
  );
