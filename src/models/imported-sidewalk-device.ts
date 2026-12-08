import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { onboardingStatusSchema, type OnboardingStatus } from "./onboarding-status.js";

export type ImportedSidewalkDevice = {
  /** The Sidewalk manufacturing serial number (SMSN) of the Sidewalk device. */
  sidewalkManufacturingSn?: string;
  /** The onboarding status of the Sidewalk device in the import task. */
  onboardingStatus?: OnboardingStatus;
  /** The reason for the onboarding status information for the Sidewalk device. */
  onboardingStatusReason?: string;
  /** The time at which the status information was last updated. */
  lastUpdateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importedSidewalkDeviceSchema: Schema<ImportedSidewalkDevice> = s.object<ImportedSidewalkDevice>(
  {
    sidewalkManufacturingSn: s.optional(s.string()),
    onboardingStatus: s.optional(s.lazy(() => onboardingStatusSchema)),
    onboardingStatusReason: s.optional(s.string()),
    lastUpdateTime: s.optional(s.dateTime()),
    _keysMap: {
      sidewalkManufacturingSn: "SidewalkManufacturingSn",
      onboardingStatus: "OnboardingStatus",
      onboardingStatusReason: "OnboardingStatusReason",
      lastUpdateTime: "LastUpdateTime",
    },
  },
  { additionalProperties: s.json() },
);
