import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledAuditMetadataSchema, type ScheduledAuditMetadata } from "./scheduled-audit-metadata.js";

export type ListScheduledAuditsResponse = {
  /** The list of scheduled audits. */
  scheduledAudits?: ScheduledAuditMetadata[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listScheduledAuditsResponseSchema: Schema<ListScheduledAuditsResponse> =
  s.object<ListScheduledAuditsResponse>(
    {
      scheduledAudits: s.optional(s.array(s.lazy(() => scheduledAuditMetadataSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
