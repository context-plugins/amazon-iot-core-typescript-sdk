import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { otaUpdateSummarySchema, type OtaUpdateSummary } from "./ota-update-summary.js";

export type ListOtaUpdatesResponse = {
  /** A list of OTA update jobs. */
  otaUpdates?: OtaUpdateSummary[];
  /** A token to use to get the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOtaUpdatesResponseSchema: Schema<ListOtaUpdatesResponse> = s.object<ListOtaUpdatesResponse>(
  {
    otaUpdates: s.optional(s.array(s.lazy(() => otaUpdateSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
