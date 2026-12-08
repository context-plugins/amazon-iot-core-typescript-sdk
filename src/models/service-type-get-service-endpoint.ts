import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ServiceTypeGetServiceEndpoint = {
  Cups: "CUPS",
  Lns: "LNS",
} as const;
export type ServiceTypeGetServiceEndpoint =
  | (typeof ServiceTypeGetServiceEndpoint)[keyof typeof ServiceTypeGetServiceEndpoint]
  | (string & {});

export const serviceTypeGetServiceEndpointSchema: EnumSchema<ServiceTypeGetServiceEndpoint> =
  s.enumOf<ServiceTypeGetServiceEndpoint>(ServiceTypeGetServiceEndpoint);
