import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the summary metric query result. */
export const QueryStatus = {
  Succeeded: "Succeeded",
  Failed: "Failed",
} as const;
export type QueryStatus = (typeof QueryStatus)[keyof typeof QueryStatus] | (string & {});

export const queryStatusSchema: EnumSchema<QueryStatus> = s.enumOf<QueryStatus>(QueryStatus);
