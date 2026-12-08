import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationDetailsSchema, type ConfigurationDetails } from "./configuration-details.js";
import { encryptionTypeSchema, type EncryptionType } from "./encryption-type.js";

export type DescribeEncryptionConfigurationResponse = {
  /** The type of the KMS key. */
  encryptionType?: EncryptionType;
  /** The ARN of the customer managed KMS key. */
  kmsKeyArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role assumed by Amazon Web Services IoT Core to call
   * KMS on behalf of the customer.
   */
  kmsAccessRoleArn?: string;
  configurationDetails?: ConfigurationDetails;
  /** The date when encryption configuration is last updated. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEncryptionConfigurationResponseSchema: Schema<DescribeEncryptionConfigurationResponse> =
  s.object<DescribeEncryptionConfigurationResponse>(
    {
      encryptionType: s.optional(s.lazy(() => encryptionTypeSchema)),
      kmsKeyArn: s.optional(s.string()),
      kmsAccessRoleArn: s.optional(s.string()),
      configurationDetails: s.optional(s.lazy(() => configurationDetailsSchema)),
      lastModifiedDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
