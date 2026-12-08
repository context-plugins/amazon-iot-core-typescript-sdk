import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountDefaultForOperationSchema,
  type AccountDefaultForOperation,
} from "./account-default-for-operation.js";

export type DescribeCertificateProviderResponse = {
  /** The name of the certificate provider. */
  certificateProviderName?: string;
  /** The ARN of the certificate provider. */
  certificateProviderArn?: string;
  /** The Lambda function ARN that's associated with the certificate provider. */
  lambdaFunctionArn?: string;
  /**
   * A list of the operations that the certificate provider will use to generate certificates. Valid
   * value: CreateCertificateFromCsr.
   */
  accountDefaultForOperations?: AccountDefaultForOperation[];
  /** The date-time string that indicates when the certificate provider was created. */
  creationDate?: Date;
  /** The date-time string that indicates when the certificate provider was last updated. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCertificateProviderResponseSchema: Schema<DescribeCertificateProviderResponse> =
  s.object<DescribeCertificateProviderResponse>(
    {
      certificateProviderName: s.optional(s.string()),
      certificateProviderArn: s.optional(s.string()),
      lambdaFunctionArn: s.optional(s.string()),
      accountDefaultForOperations: s.optional(s.array(s.lazy(() => accountDefaultForOperationSchema))),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
