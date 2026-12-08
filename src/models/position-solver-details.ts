import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { semtechGnssDetailSchema, type SemtechGnssDetail } from "./semtech-gnss-detail.js";

export type PositionSolverDetails = {
  semtechGnss?: SemtechGnssDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionSolverDetailsSchema: Schema<PositionSolverDetails> = s.object<PositionSolverDetails>(
  {
    semtechGnss: s.optional(s.lazy(() => semtechGnssDetailSchema)),
    _keysMap: {
      semtechGnss: "SemtechGnss",
    },
  },
  { additionalProperties: s.json() },
);
