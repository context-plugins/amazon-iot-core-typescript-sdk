import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether to list the command executions that were created in the ascending or descending
 * order. By default, the API returns all commands in the descending order based on the start time
 * or completion time of the executions, that are determined by the startTimeFilter and
 * completeTimeFilter parameters.
 */
export const SortOrder = {
  Ascending: "ASCENDING",
  Descending: "DESCENDING",
} as const;
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder] | (string & {});

export const sortOrderSchema: EnumSchema<SortOrder> = s.enumOf<SortOrder>(SortOrder);
