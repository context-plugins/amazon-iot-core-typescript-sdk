import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdentifierSchema, type ResourceIdentifier } from "./resource-identifier.js";

export type DescribeAuditSuppressionResponse = {
  checkName?: string;
  resourceIdentifier?: ResourceIdentifier;
  /** The epoch timestamp in seconds at which this suppression expires. */
  expirationDate?: Date;
  /** Indicates whether a suppression should exist indefinitely or not. */
  suppressIndefinitely?: boolean;
  /** The description of the audit suppression. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAuditSuppressionResponseSchema: Schema<DescribeAuditSuppressionResponse> =
  s.object<DescribeAuditSuppressionResponse>(
    {
      checkName: s.optional(s.string()),
      resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierSchema)),
      expirationDate: s.optional(s.dateTime()),
      suppressIndefinitely: s.optional(s.boolean()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
