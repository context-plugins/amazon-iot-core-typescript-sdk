import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ServiceTypeListDomainConfigurations = {
  Data: "DATA",
  CredentialProvider: "CREDENTIAL_PROVIDER",
  Jobs: "JOBS",
} as const;
export type ServiceTypeListDomainConfigurations =
  | (typeof ServiceTypeListDomainConfigurations)[keyof typeof ServiceTypeListDomainConfigurations]
  | (string & {});

export const serviceTypeListDomainConfigurationsSchema: EnumSchema<ServiceTypeListDomainConfigurations> =
  s.enumOf<ServiceTypeListDomainConfigurations>(ServiceTypeListDomainConfigurations);
