import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { suiteRunInformationSchema, type SuiteRunInformation } from "./suite-run-information.js";

export type ListSuiteRunsResponse = {
  /** An array of objects that provide summaries of information about the suite runs in the list. */
  suiteRunsList?: SuiteRunInformation[];
  /** A token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSuiteRunsResponseSchema: Schema<ListSuiteRunsResponse> = s.object<ListSuiteRunsResponse>(
  {
    suiteRunsList: s.optional(s.array(s.lazy(() => suiteRunInformationSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
