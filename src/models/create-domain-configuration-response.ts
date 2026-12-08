import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDomainConfigurationResponse = {
  /** The name of the domain configuration. */
  domainConfigurationName?: string;
  /** The ARN of the domain configuration. */
  domainConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDomainConfigurationResponseSchema: Schema<CreateDomainConfigurationResponse> =
  s.object<CreateDomainConfigurationResponse>(
    {
      domainConfigurationName: s.optional(s.string()),
      domainConfigurationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
