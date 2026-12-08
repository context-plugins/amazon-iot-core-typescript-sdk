import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvisioningTemplatesVersionsRequest = {
  /** The JSON formatted contents of the provisioning template. */
  templateBody: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisioningTemplatesVersionsRequestSchema: Schema<ProvisioningTemplatesVersionsRequest> =
  s.object<ProvisioningTemplatesVersionsRequest>(
    {
      templateBody: s.string(),
    },
    { additionalProperties: s.json() },
  );
