import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReportTypeListThingRegistrationTaskReports = {
  Errors: "ERRORS",
  Results: "RESULTS",
} as const;
export type ReportTypeListThingRegistrationTaskReports =
  | (typeof ReportTypeListThingRegistrationTaskReports)[keyof typeof ReportTypeListThingRegistrationTaskReports]
  | (string & {});

export const reportTypeListThingRegistrationTaskReportsSchema: EnumSchema<ReportTypeListThingRegistrationTaskReports> =
  s.enumOf<ReportTypeListThingRegistrationTaskReports>(ReportTypeListThingRegistrationTaskReports);
