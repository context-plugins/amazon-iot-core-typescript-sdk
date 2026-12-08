import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of service delivered by the endpoint. */
export const ServiceType = {
  Data: "DATA",
  CredentialProvider: "CREDENTIAL_PROVIDER",
  Jobs: "JOBS",
} as const;
export type ServiceType = (typeof ServiceType)[keyof typeof ServiceType] | (string & {});

export const serviceTypeSchema: EnumSchema<ServiceType> = s.enumOf<ServiceType>(ServiceType);
