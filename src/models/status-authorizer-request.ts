import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the create authorizer request. */
export const StatusAuthorizerRequest = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusAuthorizerRequest =
  | (typeof StatusAuthorizerRequest)[keyof typeof StatusAuthorizerRequest]
  | (string & {});

export const statusAuthorizerRequestSchema: EnumSchema<StatusAuthorizerRequest> =
  s.enumOf<StatusAuthorizerRequest>(StatusAuthorizerRequest);
