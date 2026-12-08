import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { provisioningHookSchema, type ProvisioningHook } from "./provisioning-hook.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  typeAwsIoTProvisioningTemplatesApiSchema,
  type TypeAwsIoTProvisioningTemplatesApi,
} from "./type-aws-io-tprovisioning-templates-api.js";

export type ProvisioningTemplatesRequest = {
  /** The name of the provisioning template. */
  templateName: string;
  /** The description of the provisioning template. */
  description?: string;
  /** The JSON formatted contents of the provisioning template. */
  templateBody: string;
  /** True to enable the provisioning template, otherwise false. */
  enabled?: boolean;
  /**
   * The role ARN for the role associated with the provisioning template. This IoT role grants
   * permission to provision a device.
   */
  provisioningRoleArn: string;
  preProvisioningHook?: ProvisioningHook;
  /**
   * Metadata which can be used to manage the provisioning template. For URI Request parameters use
   * format: ...key1=value1&key2=value2... For the CLI command-line parameter use format: &&tags
   * "key1=value1&key2=value2..." For the cli-input-json file use format: "tags":
   * "key1=value1&key2=value2..."
   */
  tags?: Tag[];
  /**
   * The type you define in a provisioning template. You can create a template with only one type.
   * You can't change the template type after its creation. The default value is FLEET_PROVISIONING.
   * For more information about provisioning template, see: Provisioning template.
   */
  type?: TypeAwsIoTProvisioningTemplatesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisioningTemplatesRequestSchema: Schema<ProvisioningTemplatesRequest> =
  s.object<ProvisioningTemplatesRequest>(
    {
      templateName: s.string(),
      description: s.optional(s.string()),
      templateBody: s.string(),
      enabled: s.optional(s.boolean()),
      provisioningRoleArn: s.string(),
      preProvisioningHook: s.optional(s.lazy(() => provisioningHookSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      type: s.optional(s.lazy(() => typeAwsIoTProvisioningTemplatesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
