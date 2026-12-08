import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The endpoint's service type. */
export const ServiceTypeAwsIoTOperationsApi = {
  Cups: "CUPS",
  Lns: "LNS",
} as const;
export type ServiceTypeAwsIoTOperationsApi =
  | (typeof ServiceTypeAwsIoTOperationsApi)[keyof typeof ServiceTypeAwsIoTOperationsApi]
  | (string & {});

export const serviceTypeAwsIoTOperationsApiSchema: EnumSchema<ServiceTypeAwsIoTOperationsApi> =
  s.enumOf<ServiceTypeAwsIoTOperationsApi>(ServiceTypeAwsIoTOperationsApi);
