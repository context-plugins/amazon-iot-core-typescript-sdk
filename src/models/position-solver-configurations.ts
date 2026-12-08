import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  semtechGnssConfigurationSchema,
  type SemtechGnssConfiguration,
} from "./semtech-gnss-configuration.js";

export type PositionSolverConfigurations = {
  semtechGnss?: SemtechGnssConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionSolverConfigurationsSchema: Schema<PositionSolverConfigurations> =
  s.object<PositionSolverConfigurations>(
    {
      semtechGnss: s.optional(s.lazy(() => semtechGnssConfigurationSchema)),
      _keysMap: {
        semtechGnss: "SemtechGnss",
      },
    },
    { additionalProperties: s.json() },
  );
