import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The dynamic thing group status. */
export const StatusAwsIoTThingGroupsApi = {
  Active: "ACTIVE",
  Building: "BUILDING",
  Rebuilding: "REBUILDING",
} as const;
export type StatusAwsIoTThingGroupsApi =
  | (typeof StatusAwsIoTThingGroupsApi)[keyof typeof StatusAwsIoTThingGroupsApi]
  | (string & {});

export const statusAwsIoTThingGroupsApiSchema: EnumSchema<StatusAwsIoTThingGroupsApi> =
  s.enumOf<StatusAwsIoTThingGroupsApi>(StatusAwsIoTThingGroupsApi);
