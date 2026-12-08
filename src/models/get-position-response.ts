import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accuracySchema, type Accuracy } from "./accuracy.js";
import { solverProviderSchema, type SolverProvider } from "./solver-provider.js";
import { solverTypeSchema, type SolverType } from "./solver-type.js";

export type GetPositionResponse = {
  /** The position information of the resource. */
  position?: number[];
  accuracy?: Accuracy;
  /** The type of solver used to identify the position of the resource. */
  solverType?: SolverType;
  /** The vendor of the positioning solver. */
  solverProvider?: SolverProvider;
  /** The version of the positioning solver. */
  solverVersion?: string;
  /** The timestamp at which the device's position was determined. */
  timestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPositionResponseSchema: Schema<GetPositionResponse> = s.object<GetPositionResponse>(
  {
    position: s.optional(s.array(s.float64())),
    accuracy: s.optional(s.lazy(() => accuracySchema)),
    solverType: s.optional(s.lazy(() => solverTypeSchema)),
    solverProvider: s.optional(s.lazy(() => solverProviderSchema)),
    solverVersion: s.optional(s.string()),
    timestamp: s.optional(s.string()),
    _keysMap: {
      position: "Position",
      accuracy: "Accuracy",
      solverType: "SolverType",
      solverProvider: "SolverProvider",
      solverVersion: "SolverVersion",
      timestamp: "Timestamp",
    },
  },
  { additionalProperties: s.json() },
);
