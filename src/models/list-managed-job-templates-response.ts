import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedJobTemplateSummarySchema,
  type ManagedJobTemplateSummary,
} from "./managed-job-template-summary.js";

export type ListManagedJobTemplatesResponse = {
  /** A list of managed job templates that are returned. */
  managedJobTemplates?: ManagedJobTemplateSummary[];
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listManagedJobTemplatesResponseSchema: Schema<ListManagedJobTemplatesResponse> =
  s.object<ListManagedJobTemplatesResponse>(
    {
      managedJobTemplates: s.optional(s.array(s.lazy(() => managedJobTemplateSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
