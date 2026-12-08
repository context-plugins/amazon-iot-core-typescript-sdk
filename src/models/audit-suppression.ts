import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdentifierSchema, type ResourceIdentifier } from "./resource-identifier.js";

export type AuditSuppression = {
  checkName: string;
  resourceIdentifier: ResourceIdentifier;
  /**
   * The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to.
   */
  expirationDate?: Date;
  /** Indicates whether a suppression should exist indefinitely or not. */
  suppressIndefinitely?: boolean;
  /** The description of the audit suppression. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditSuppressionSchema: Schema<AuditSuppression> = s.object<AuditSuppression>(
  {
    checkName: s.string(),
    resourceIdentifier: resourceIdentifierSchema,
    expirationDate: s.optional(s.dateTime()),
    suppressIndefinitely: s.optional(s.boolean()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
