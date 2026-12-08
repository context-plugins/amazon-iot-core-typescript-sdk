import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsIoTProvisioningTemplatesApiSchema,
  type TypeAwsIoTProvisioningTemplatesApi,
} from "./type-aws-io-tprovisioning-templates-api.js";

export type ProvisioningTemplateSummary = {
  /** The ARN of the provisioning template. */
  templateArn?: string;
  /** The name of the provisioning template. */
  templateName?: string;
  /** The description of the provisioning template. */
  description?: string;
  /** The date when the provisioning template summary was created. */
  creationDate?: Date;
  /** The date when the provisioning template summary was last modified. */
  lastModifiedDate?: Date;
  /** True if the fleet provision template is enabled, otherwise false. */
  enabled?: boolean;
  /**
   * The type you define in a provisioning template. You can create a template with only one type.
   * You can't change the template type after its creation. The default value is FLEET_PROVISIONING.
   * For more information about provisioning template, see: Provisioning template.
   */
  type?: TypeAwsIoTProvisioningTemplatesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisioningTemplateSummarySchema: Schema<ProvisioningTemplateSummary> =
  s.object<ProvisioningTemplateSummary>(
    {
      templateArn: s.optional(s.string()),
      templateName: s.optional(s.string()),
      description: s.optional(s.string()),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
      enabled: s.optional(s.boolean()),
      type: s.optional(s.lazy(() => typeAwsIoTProvisioningTemplatesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
