import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportTypeSchema, type ReportType } from "./report-type.js";

export type ListThingRegistrationTaskReportsResponse = {
  /** Links to the task resources. */
  resourceLinks?: string[];
  /** The type of task report. */
  reportType?: ReportType;
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listThingRegistrationTaskReportsResponseSchema: Schema<ListThingRegistrationTaskReportsResponse> =
  s.object<ListThingRegistrationTaskReportsResponse>(
    {
      resourceLinks: s.optional(s.array(s.string())),
      reportType: s.optional(s.lazy(() => reportTypeSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
