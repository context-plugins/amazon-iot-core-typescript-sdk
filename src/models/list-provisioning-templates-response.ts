import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  provisioningTemplateSummarySchema,
  type ProvisioningTemplateSummary,
} from "./provisioning-template-summary.js";

export type ListProvisioningTemplatesResponse = {
  /** A list of provisioning templates */
  templates?: ProvisioningTemplateSummary[];
  /** A token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProvisioningTemplatesResponseSchema: Schema<ListProvisioningTemplatesResponse> =
  s.object<ListProvisioningTemplatesResponse>(
    {
      templates: s.optional(s.array(s.lazy(() => provisioningTemplateSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
