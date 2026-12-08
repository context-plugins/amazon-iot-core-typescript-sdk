import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the field. */
export const TypeAwsIoTIndexingApi = {
  Number: "Number",
  String: "String",
  Boolean: "Boolean",
} as const;
export type TypeAwsIoTIndexingApi =
  | (typeof TypeAwsIoTIndexingApi)[keyof typeof TypeAwsIoTIndexingApi]
  | (string & {});

export const typeAwsIoTIndexingApiSchema: EnumSchema<TypeAwsIoTIndexingApi> =
  s.enumOf<TypeAwsIoTIndexingApi>(TypeAwsIoTIndexingApi);
