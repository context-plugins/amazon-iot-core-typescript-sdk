import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How often the scheduled audit occurs. */
export const FrequencyScheduledAuditMetadata = {
  Daily: "DAILY",
  Weekly: "WEEKLY",
  Biweekly: "BIWEEKLY",
  Monthly: "MONTHLY",
} as const;
export type FrequencyScheduledAuditMetadata =
  | (typeof FrequencyScheduledAuditMetadata)[keyof typeof FrequencyScheduledAuditMetadata]
  | (string & {});

export const frequencyScheduledAuditMetadataSchema: EnumSchema<FrequencyScheduledAuditMetadata> =
  s.enumOf<FrequencyScheduledAuditMetadata>(FrequencyScheduledAuditMetadata);
