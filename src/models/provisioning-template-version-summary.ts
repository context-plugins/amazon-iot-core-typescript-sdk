import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvisioningTemplateVersionSummary = {
  /** The ID of the fleet provisioning template version. */
  versionId?: number;
  /** The date when the provisioning template version was created */
  creationDate?: Date;
  /** True if the provisioning template version is the default version, otherwise false. */
  isDefaultVersion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisioningTemplateVersionSummarySchema: Schema<ProvisioningTemplateVersionSummary> =
  s.object<ProvisioningTemplateVersionSummary>(
    {
      versionId: s.optional(s.int()),
      creationDate: s.optional(s.dateTime()),
      isDefaultVersion: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
