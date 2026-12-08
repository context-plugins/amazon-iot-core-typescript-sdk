import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status to which the domain configuration should be updated. */
export const DomainConfigurationStatusDomainConfigurationsRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type DomainConfigurationStatusDomainConfigurationsRequest =
  | (typeof DomainConfigurationStatusDomainConfigurationsRequest)[keyof typeof DomainConfigurationStatusDomainConfigurationsRequest]
  | (string & {});

export const domainConfigurationStatusDomainConfigurationsRequestSchema: EnumSchema<DomainConfigurationStatusDomainConfigurationsRequest> =
  s.enumOf<DomainConfigurationStatusDomainConfigurationsRequest>(
    DomainConfigurationStatusDomainConfigurationsRequest,
  );
