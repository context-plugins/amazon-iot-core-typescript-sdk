import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of positioning solver used. */
export const TypeAwsIoTPositionConfigurationsApi = {
  Gnss: "GNSS",
} as const;
export type TypeAwsIoTPositionConfigurationsApi =
  | (typeof TypeAwsIoTPositionConfigurationsApi)[keyof typeof TypeAwsIoTPositionConfigurationsApi]
  | (string & {});

export const typeAwsIoTPositionConfigurationsApiSchema: EnumSchema<TypeAwsIoTPositionConfigurationsApi> =
  s.enumOf<TypeAwsIoTPositionConfigurationsApi>(TypeAwsIoTPositionConfigurationsApi);
