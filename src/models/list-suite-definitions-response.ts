import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  suiteDefinitionInformationSchema,
  type SuiteDefinitionInformation,
} from "./suite-definition-information.js";

export type ListSuiteDefinitionsResponse = {
  /**
   * An array of objects that provide summaries of information about the suite definitions in the
   * list.
   */
  suiteDefinitionInformationList?: SuiteDefinitionInformation[];
  /** A token used to get the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSuiteDefinitionsResponseSchema: Schema<ListSuiteDefinitionsResponse> =
  s.object<ListSuiteDefinitionsResponse>(
    {
      suiteDefinitionInformationList: s.optional(s.array(s.lazy(() => suiteDefinitionInformationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
