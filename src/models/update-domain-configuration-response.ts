import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDomainConfigurationResponse = {
  /** The name of the domain configuration that was updated. */
  domainConfigurationName?: string;
  /** The ARN of the domain configuration that was updated. */
  domainConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDomainConfigurationResponseSchema: Schema<UpdateDomainConfigurationResponse> =
  s.object<UpdateDomainConfigurationResponse>(
    {
      domainConfigurationName: s.optional(s.string()),
      domainConfigurationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
