import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fuotaTaskSchema, type FuotaTask } from "./fuota-task.js";

export type ListFuotaTasksResponse = {
  /**
   * To retrieve the next set of results, the nextToken value from a previous response; otherwise
   * null to receive the first set of results.
   */
  nextToken?: string;
  fuotaTaskList?: FuotaTask[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFuotaTasksResponseSchema: Schema<ListFuotaTasksResponse> = s.object<ListFuotaTasksResponse>(
  {
    nextToken: s.optional(s.string()),
    fuotaTaskList: s.optional(s.array(s.lazy(() => fuotaTaskSchema))),
    _keysMap: {
      nextToken: "NextToken",
      fuotaTaskList: "FuotaTaskList",
    },
  },
  { additionalProperties: s.json() },
);
