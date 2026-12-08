import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cannedAclSchema, type CannedAcl } from "./canned-acl.js";

export type S3Action = {
  /** The ARN of the IAM role that grants access. */
  roleArn: string;
  /** The Amazon S3 bucket. */
  bucketName: string;
  /**
   * The object key. For more information, see Actions, resources, and condition keys for Amazon S3.
   */
  key: string;
  /**
   * The Amazon S3 canned ACL that controls access to the object identified by the object key. For
   * more information, see S3 canned ACLs.
   */
  cannedAcl?: CannedAcl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ActionSchema: Schema<S3Action> = s.object<S3Action>(
  {
    roleArn: s.string(),
    bucketName: s.string(),
    key: s.string(),
    cannedAcl: s.optional(s.lazy(() => cannedAclSchema)),
  },
  { additionalProperties: s.json() },
);
