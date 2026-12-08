import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortOrderAwsIoTCommandsApi = {
  Ascending: "ASCENDING",
  Descending: "DESCENDING",
} as const;
export type SortOrderAwsIoTCommandsApi =
  | (typeof SortOrderAwsIoTCommandsApi)[keyof typeof SortOrderAwsIoTCommandsApi]
  | (string & {});

export const sortOrderAwsIoTCommandsApiSchema: EnumSchema<SortOrderAwsIoTCommandsApi> =
  s.enumOf<SortOrderAwsIoTCommandsApi>(SortOrderAwsIoTCommandsApi);
