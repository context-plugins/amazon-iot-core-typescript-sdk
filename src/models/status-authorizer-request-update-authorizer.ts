import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the update authorizer request. */
export const StatusAuthorizerRequestUpdateAuthorizer = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAuthorizerRequestUpdateAuthorizer =
  | (typeof StatusAuthorizerRequestUpdateAuthorizer)[keyof typeof StatusAuthorizerRequestUpdateAuthorizer]
  | (string & {});

export const statusAuthorizerRequestUpdateAuthorizerSchema: EnumSchema<StatusAuthorizerRequestUpdateAuthorizer> =
  s.enumOf<StatusAuthorizerRequestUpdateAuthorizer>(StatusAuthorizerRequestUpdateAuthorizer);
