import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positionSolverDetailsSchema, type PositionSolverDetails } from "./position-solver-details.js";

export type GetPositionConfigurationResponse = {
  solvers?: PositionSolverDetails;
  /**
   * The position data destination that describes the AWS IoT rule that processes the device's
   * position data for use by AWS IoT Core for LoRaWAN.
   */
  destination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPositionConfigurationResponseSchema: Schema<GetPositionConfigurationResponse> =
  s.object<GetPositionConfigurationResponse>(
    {
      solvers: s.optional(s.lazy(() => positionSolverDetailsSchema)),
      destination: s.optional(s.string()),
      _keysMap: {
        solvers: "Solvers",
        destination: "Destination",
      },
    },
    { additionalProperties: s.json() },
  );
