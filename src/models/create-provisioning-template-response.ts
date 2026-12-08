import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateProvisioningTemplateResponse = {
  /** The ARN that identifies the provisioning template. */
  templateArn?: string;
  /** The name of the provisioning template. */
  templateName?: string;
  /** The default version of the provisioning template. */
  defaultVersionId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProvisioningTemplateResponseSchema: Schema<CreateProvisioningTemplateResponse> =
  s.object<CreateProvisioningTemplateResponse>(
    {
      templateArn: s.optional(s.string()),
      templateName: s.optional(s.string()),
      defaultVersionId: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
