import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { provisioningHookSchema, type ProvisioningHook } from "./provisioning-hook.js";
import {
  typeAwsIoTProvisioningTemplatesApiSchema,
  type TypeAwsIoTProvisioningTemplatesApi,
} from "./type-aws-io-tprovisioning-templates-api.js";

export type DescribeProvisioningTemplateResponse = {
  /** The ARN of the provisioning template. */
  templateArn?: string;
  /** The name of the provisioning template. */
  templateName?: string;
  /** The description of the provisioning template. */
  description?: string;
  /** The date when the provisioning template was created. */
  creationDate?: Date;
  /** The date when the provisioning template was last modified. */
  lastModifiedDate?: Date;
  /** The default fleet template version ID. */
  defaultVersionId?: number;
  /** The JSON formatted contents of the provisioning template. */
  templateBody?: string;
  /** True if the provisioning template is enabled, otherwise false. */
  enabled?: boolean;
  /**
   * The ARN of the role associated with the provisioning template. This IoT role grants permission
   * to provision a device.
   */
  provisioningRoleArn?: string;
  preProvisioningHook?: ProvisioningHook;
  /**
   * The type you define in a provisioning template. You can create a template with only one type.
   * You can't change the template type after its creation. The default value is FLEET_PROVISIONING.
   * For more information about provisioning template, see: Provisioning template.
   */
  type?: TypeAwsIoTProvisioningTemplatesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProvisioningTemplateResponseSchema: Schema<DescribeProvisioningTemplateResponse> =
  s.object<DescribeProvisioningTemplateResponse>(
    {
      templateArn: s.optional(s.string()),
      templateName: s.optional(s.string()),
      description: s.optional(s.string()),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
      defaultVersionId: s.optional(s.int()),
      templateBody: s.optional(s.string()),
      enabled: s.optional(s.boolean()),
      provisioningRoleArn: s.optional(s.string()),
      preProvisioningHook: s.optional(s.lazy(() => provisioningHookSchema)),
      type: s.optional(s.lazy(() => typeAwsIoTProvisioningTemplatesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
