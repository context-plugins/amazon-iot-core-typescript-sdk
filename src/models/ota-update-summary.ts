import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OtaUpdateSummary = {
  /** The OTA update ID. */
  otaUpdateId?: string;
  /** The OTA update ARN. */
  otaUpdateArn?: string;
  /** The date when the OTA update was created. */
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const otaUpdateSummarySchema: Schema<OtaUpdateSummary> = s.object<OtaUpdateSummary>(
  {
    otaUpdateId: s.optional(s.string()),
    otaUpdateArn: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
