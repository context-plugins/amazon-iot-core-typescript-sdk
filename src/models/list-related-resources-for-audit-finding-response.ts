import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedResourceSchema, type RelatedResource } from "./related-resource.js";

export type ListRelatedResourcesForAuditFindingResponse = {
  /** The related resources. */
  relatedResources?: RelatedResource[];
  /**
   * A token that can be used to retrieve the next set of results, or null for the first API call.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRelatedResourcesForAuditFindingResponseSchema: Schema<ListRelatedResourcesForAuditFindingResponse> =
  s.object<ListRelatedResourcesForAuditFindingResponse>(
    {
      relatedResources: s.optional(s.array(s.lazy(() => relatedResourceSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
