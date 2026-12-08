import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the domain. */
export const DomainType = {
  Endpoint: "ENDPOINT",
  AwsManaged: "AWS_MANAGED",
  CustomerManaged: "CUSTOMER_MANAGED",
} as const;
export type DomainType = (typeof DomainType)[keyof typeof DomainType] | (string & {});

export const domainTypeSchema: EnumSchema<DomainType> = s.enumOf<DomainType>(DomainType);
