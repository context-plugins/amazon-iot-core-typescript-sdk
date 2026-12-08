import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeProvisioningTemplateVersionResponse = {
  /** The provisioning template version ID. */
  versionId?: number;
  /** The date when the provisioning template version was created. */
  creationDate?: Date;
  /** The JSON formatted contents of the provisioning template version. */
  templateBody?: string;
  /** True if the provisioning template version is the default version. */
  isDefaultVersion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProvisioningTemplateVersionResponseSchema: Schema<DescribeProvisioningTemplateVersionResponse> =
  s.object<DescribeProvisioningTemplateVersionResponse>(
    {
      versionId: s.optional(s.int()),
      creationDate: s.optional(s.dateTime()),
      templateBody: s.optional(s.string()),
      isDefaultVersion: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
