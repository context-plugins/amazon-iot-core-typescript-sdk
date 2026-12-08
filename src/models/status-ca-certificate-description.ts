import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a CA certificate. */
export const StatusCaCertificateDescription = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusCaCertificateDescription =
  | (typeof StatusCaCertificateDescription)[keyof typeof StatusCaCertificateDescription]
  | (string & {});

export const statusCaCertificateDescriptionSchema: EnumSchema<StatusCaCertificateDescription> =
  s.enumOf<StatusCaCertificateDescription>(StatusCaCertificateDescription);
