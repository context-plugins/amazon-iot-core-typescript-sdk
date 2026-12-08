import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  positionSolverConfigurationsSchema,
  type PositionSolverConfigurations,
} from "./position-solver-configurations.js";

export type PositionConfigurationsRequest = {
  solvers?: PositionSolverConfigurations;
  /**
   * The position data destination that describes the AWS IoT rule that processes the device's
   * position data for use by AWS IoT Core for LoRaWAN.
   */
  destination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionConfigurationsRequestSchema: Schema<PositionConfigurationsRequest> =
  s.object<PositionConfigurationsRequest>(
    {
      solvers: s.optional(s.lazy(() => positionSolverConfigurationsSchema)),
      destination: s.optional(s.string()),
      _keysMap: {
        solvers: "Solvers",
        destination: "Destination",
      },
    },
    { additionalProperties: s.json() },
  );
