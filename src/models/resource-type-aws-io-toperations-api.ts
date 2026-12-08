import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResourceTypeAwsIoTOperationsApi = {
  WirelessDevice: "WirelessDevice",
  WirelessGateway: "WirelessGateway",
} as const;
export type ResourceTypeAwsIoTOperationsApi =
  | (typeof ResourceTypeAwsIoTOperationsApi)[keyof typeof ResourceTypeAwsIoTOperationsApi]
  | (string & {});

export const resourceTypeAwsIoTOperationsApiSchema: EnumSchema<ResourceTypeAwsIoTOperationsApi> =
  s.enumOf<ResourceTypeAwsIoTOperationsApi>(ResourceTypeAwsIoTOperationsApi);
