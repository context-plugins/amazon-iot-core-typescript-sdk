import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the dimension. */
export const TypeAwsIoTDimensionsApi = {
  TopicFilter: "TOPIC_FILTER",
} as const;
export type TypeAwsIoTDimensionsApi =
  | (typeof TypeAwsIoTDimensionsApi)[keyof typeof TypeAwsIoTDimensionsApi]
  | (string & {});

export const typeAwsIoTDimensionsApiSchema: EnumSchema<TypeAwsIoTDimensionsApi> =
  s.enumOf<TypeAwsIoTDimensionsApi>(TypeAwsIoTDimensionsApi);
