import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The onboarding status of the Sidewalk device in the import task. */
export const OnboardingStatus = {
  Initialized: "INITIALIZED",
  Pending: "PENDING",
  Onboarded: "ONBOARDED",
  Failed: "FAILED",
} as const;
export type OnboardingStatus = (typeof OnboardingStatus)[keyof typeof OnboardingStatus] | (string & {});

export const onboardingStatusSchema: EnumSchema<OnboardingStatus> =
  s.enumOf<OnboardingStatus>(OnboardingStatus);
