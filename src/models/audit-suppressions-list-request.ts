import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdentifierSchema, type ResourceIdentifier } from "./resource-identifier.js";

export type AuditSuppressionsListRequest = {
  checkName?: string;
  resourceIdentifier?: ResourceIdentifier;
  /**
   * Determines whether suppressions are listed in ascending order by expiration date or not. If
   * parameter isn't provided, ascendingOrder=true.
   */
  ascendingOrder?: boolean;
  /** The token for the next set of results. */
  nextToken?: string;
  /** The maximum number of results to return at one time. The default is 25. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditSuppressionsListRequestSchema: Schema<AuditSuppressionsListRequest> =
  s.object<AuditSuppressionsListRequest>(
    {
      checkName: s.optional(s.string()),
      resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierSchema)),
      ascendingOrder: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
