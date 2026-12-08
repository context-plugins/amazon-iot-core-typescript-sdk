import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionTypeSchema, type EncryptionType } from "./encryption-type.js";

export type EncryptionConfigurationRequest = {
  /** The type of the KMS key. */
  encryptionType: EncryptionType;
  /** The ARN of the customer managedKMS key. */
  kmsKeyArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role assumed by Amazon Web Services IoT Core to call
   * KMS on behalf of the customer.
   */
  kmsAccessRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationRequestSchema: Schema<EncryptionConfigurationRequest> =
  s.object<EncryptionConfigurationRequest>(
    {
      encryptionType: encryptionTypeSchema,
      kmsKeyArn: s.optional(s.string()),
      kmsAccessRoleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
