import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activeViolationSchema, type ActiveViolation } from "./active-violation.js";

export type ListActiveViolationsResponse = {
  /** The list of active violations. */
  activeViolations?: ActiveViolation[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listActiveViolationsResponseSchema: Schema<ListActiveViolationsResponse> =
  s.object<ListActiveViolationsResponse>(
    {
      activeViolations: s.optional(s.array(s.lazy(() => activeViolationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
