import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdentifierSchema, type ResourceIdentifier } from "./resource-identifier.js";

export type AuditSuppressionsDescribeRequest = {
  checkName: string;
  resourceIdentifier: ResourceIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditSuppressionsDescribeRequestSchema: Schema<AuditSuppressionsDescribeRequest> =
  s.object<AuditSuppressionsDescribeRequest>(
    {
      checkName: s.string(),
      resourceIdentifier: resourceIdentifierSchema,
    },
    { additionalProperties: s.json() },
  );
