import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of service delivered by the endpoint. Amazon Web Services IoT Core currently supports
 * only the DATA service type.
 */
export const ServiceTypeDomainConfigurationsRequest = {
  Data: "DATA",
  CredentialProvider: "CREDENTIAL_PROVIDER",
  Jobs: "JOBS",
} as const;
export type ServiceTypeDomainConfigurationsRequest =
  | (typeof ServiceTypeDomainConfigurationsRequest)[keyof typeof ServiceTypeDomainConfigurationsRequest]
  | (string & {});

export const serviceTypeDomainConfigurationsRequestSchema: EnumSchema<ServiceTypeDomainConfigurationsRequest> =
  s.enumOf<ServiceTypeDomainConfigurationsRequest>(ServiceTypeDomainConfigurationsRequest);
