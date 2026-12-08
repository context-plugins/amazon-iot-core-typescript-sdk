import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateProvisioningTemplateVersionResponse = {
  /** The ARN that identifies the provisioning template. */
  templateArn?: string;
  /** The name of the provisioning template. */
  templateName?: string;
  /** The version of the provisioning template. */
  versionId?: number;
  /** True if the provisioning template version is the default version, otherwise false. */
  isDefaultVersion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProvisioningTemplateVersionResponseSchema: Schema<CreateProvisioningTemplateVersionResponse> =
  s.object<CreateProvisioningTemplateVersionResponse>(
    {
      templateArn: s.optional(s.string()),
      templateName: s.optional(s.string()),
      versionId: s.optional(s.int()),
      isDefaultVersion: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
