import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the CA certificate configured for auto registration of device certificates. Valid values
 * are "ENABLE" and "DISABLE"
 */
export const AutoRegistrationStatus = {
  Enable: "ENABLE",
  Disable: "DISABLE",
} as const;
export type AutoRegistrationStatus =
  | (typeof AutoRegistrationStatus)[keyof typeof AutoRegistrationStatus]
  | (string & {});

export const autoRegistrationStatusSchema: EnumSchema<AutoRegistrationStatus> =
  s.enumOf<AutoRegistrationStatus>(AutoRegistrationStatus);
