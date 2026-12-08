import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { violationEventSchema, type ViolationEvent } from "./violation-event.js";

export type ListViolationEventsResponse = {
  /**
   * The security profile violation alerts issued for this account during the given time period,
   * potentially filtered by security profile, behavior violated, or thing (device) violating.
   */
  violationEvents?: ViolationEvent[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listViolationEventsResponseSchema: Schema<ListViolationEventsResponse> =
  s.object<ListViolationEventsResponse>(
    {
      violationEvents: s.optional(s.array(s.lazy(() => violationEventSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
