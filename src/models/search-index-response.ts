import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thingDocumentSchema, type ThingDocument } from "./thing-document.js";
import { thingGroupDocumentSchema, type ThingGroupDocument } from "./thing-group-document.js";

export type SearchIndexResponse = {
  /** The token used to get the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** The things that match the search query. */
  things?: ThingDocument[];
  /** The thing groups that match the search query. */
  thingGroups?: ThingGroupDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchIndexResponseSchema: Schema<SearchIndexResponse> = s.object<SearchIndexResponse>(
  {
    nextToken: s.optional(s.string()),
    things: s.optional(s.array(s.lazy(() => thingDocumentSchema))),
    thingGroups: s.optional(s.array(s.lazy(() => thingGroupDocumentSchema))),
  },
  { additionalProperties: s.json() },
);
