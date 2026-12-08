import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListAuthorizers = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusListAuthorizers =
  | (typeof StatusListAuthorizers)[keyof typeof StatusListAuthorizers]
  | (string & {});

export const statusListAuthorizersSchema: EnumSchema<StatusListAuthorizers> =
  s.enumOf<StatusListAuthorizers>(StatusListAuthorizers);
