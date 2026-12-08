import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NewAutoRegistrationStatus = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type NewAutoRegistrationStatus =
  | (typeof NewAutoRegistrationStatus)[keyof typeof NewAutoRegistrationStatus]
  | (string & {});

export const newAutoRegistrationStatusSchema: EnumSchema<NewAutoRegistrationStatus> =
  s.enumOf<NewAutoRegistrationStatus>(NewAutoRegistrationStatus);
