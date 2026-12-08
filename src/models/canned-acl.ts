import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Amazon S3 canned ACL that controls access to the object identified by the object key. For
 * more information, see S3 canned ACLs.
 */
export const CannedAcl = {
  Private: "private",
  PublicRead: "public-read",
  PublicReadWrite: "public-read-write",
  AwsExecRead: "aws-exec-read",
  AuthenticatedRead: "authenticated-read",
  BucketOwnerRead: "bucket-owner-read",
  BucketOwnerFullControl: "bucket-owner-full-control",
  LogDeliveryWrite: "log-delivery-write",
} as const;
export type CannedAcl = (typeof CannedAcl)[keyof typeof CannedAcl] | (string & {});

export const cannedAclSchema: EnumSchema<CannedAcl> = s.enumOf<CannedAcl>(CannedAcl);
