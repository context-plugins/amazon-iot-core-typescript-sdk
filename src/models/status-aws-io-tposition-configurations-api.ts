import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status indicating whether the solver is enabled. */
export const StatusAwsIoTPositionConfigurationsApi = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type StatusAwsIoTPositionConfigurationsApi =
  | (typeof StatusAwsIoTPositionConfigurationsApi)[keyof typeof StatusAwsIoTPositionConfigurationsApi]
  | (string & {});

export const statusAwsIoTPositionConfigurationsApiSchema: EnumSchema<StatusAwsIoTPositionConfigurationsApi> =
  s.enumOf<StatusAwsIoTPositionConfigurationsApi>(StatusAwsIoTPositionConfigurationsApi);
