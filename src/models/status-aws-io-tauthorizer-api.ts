import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the authorizer. */
export const StatusAwsIoTAuthorizerApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAwsIoTAuthorizerApi =
  | (typeof StatusAwsIoTAuthorizerApi)[keyof typeof StatusAwsIoTAuthorizerApi]
  | (string & {});

export const statusAwsIoTAuthorizerApiSchema: EnumSchema<StatusAwsIoTAuthorizerApi> =
  s.enumOf<StatusAwsIoTAuthorizerApi>(StatusAwsIoTAuthorizerApi);
