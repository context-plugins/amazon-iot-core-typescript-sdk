import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSuiteRunReportResponse = {
  /** Download URL of the qualification report. */
  qualificationReportDownloadUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSuiteRunReportResponseSchema: Schema<GetSuiteRunReportResponse> =
  s.object<GetSuiteRunReportResponse>(
    {
      qualificationReportDownloadUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
