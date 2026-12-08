import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdentifierSchema, type ResourceIdentifier } from "./resource-identifier.js";

export type AuditSuppressionsCreateRequest = {
  checkName: string;
  resourceIdentifier: ResourceIdentifier;
  /** The epoch timestamp in seconds at which this suppression expires. */
  expirationDate?: Date;
  /** Indicates whether a suppression should exist indefinitely or not. */
  suppressIndefinitely?: boolean;
  /** The description of the audit suppression. */
  description?: string;
  /**
   * Each audit supression must have a unique client request token. If you try to create a new audit
   * suppression with the same token as one that already exists, an exception occurs. If you omit
   * this value, Amazon Web Services SDKs will automatically generate a unique client request.
   */
  clientRequestToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditSuppressionsCreateRequestSchema: Schema<AuditSuppressionsCreateRequest> =
  s.object<AuditSuppressionsCreateRequest>(
    {
      checkName: s.string(),
      resourceIdentifier: resourceIdentifierSchema,
      expirationDate: s.optional(s.dateTime()),
      suppressIndefinitely: s.optional(s.boolean()),
      description: s.optional(s.string()),
      clientRequestToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
