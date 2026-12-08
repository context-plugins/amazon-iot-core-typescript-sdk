import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceTypeSchema, type ServiceType } from "./service-type.js";

export type DomainConfigurationSummary = {
  /** The name of the domain configuration. This value must be unique to a region. */
  domainConfigurationName?: string;
  /** The ARN of the domain configuration. */
  domainConfigurationArn?: string;
  /** The type of service delivered by the endpoint. */
  serviceType?: ServiceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainConfigurationSummarySchema: Schema<DomainConfigurationSummary> =
  s.object<DomainConfigurationSummary>(
    {
      domainConfigurationName: s.optional(s.string()),
      domainConfigurationArn: s.optional(s.string()),
      serviceType: s.optional(s.lazy(() => serviceTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
