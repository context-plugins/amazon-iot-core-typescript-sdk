import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Resource type of the resource for the position configuration. */
export const ResourceTypeAwsIoTPositionConfigurationsApi = {
  WirelessDevice: "WirelessDevice",
  WirelessGateway: "WirelessGateway",
} as const;
export type ResourceTypeAwsIoTPositionConfigurationsApi =
  | (typeof ResourceTypeAwsIoTPositionConfigurationsApi)[keyof typeof ResourceTypeAwsIoTPositionConfigurationsApi]
  | (string & {});

export const resourceTypeAwsIoTPositionConfigurationsApiSchema: EnumSchema<ResourceTypeAwsIoTPositionConfigurationsApi> =
  s.enumOf<ResourceTypeAwsIoTPositionConfigurationsApi>(ResourceTypeAwsIoTPositionConfigurationsApi);
