import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { provisioningHookSchema, type ProvisioningHook } from "./provisioning-hook.js";

export type ProvisioningTemplatesRequestUpdateProvisioningTemplate = {
  /** The description of the provisioning template. */
  description?: string;
  /** True to enable the provisioning template, otherwise false. */
  enabled?: boolean;
  /** The ID of the default provisioning template version. */
  defaultVersionId?: number;
  /**
   * The ARN of the role associated with the provisioning template. This IoT role grants permission
   * to provision a device.
   */
  provisioningRoleArn?: string;
  preProvisioningHook?: ProvisioningHook;
  /** Removes pre-provisioning hook template. */
  removePreProvisioningHook?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisioningTemplatesRequestUpdateProvisioningTemplateSchema: Schema<ProvisioningTemplatesRequestUpdateProvisioningTemplate> =
  s.object<ProvisioningTemplatesRequestUpdateProvisioningTemplate>(
    {
      description: s.optional(s.string()),
      enabled: s.optional(s.boolean()),
      defaultVersionId: s.optional(s.int()),
      provisioningRoleArn: s.optional(s.string()),
      preProvisioningHook: s.optional(s.lazy(() => provisioningHookSchema)),
      removePreProvisioningHook: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
