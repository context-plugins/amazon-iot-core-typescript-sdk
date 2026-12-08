import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountDefaultForOperationSchema,
  type AccountDefaultForOperation,
} from "./account-default-for-operation.js";
import { tagSchema, type Tag } from "./tag.js";

export type CertificateProvidersRequest = {
  /** The ARN of the Lambda function that defines the authentication logic. */
  lambdaFunctionArn: string;
  /**
   * A list of the operations that the certificate provider will use to generate certificates. Valid
   * value: CreateCertificateFromCsr.
   */
  accountDefaultForOperations: AccountDefaultForOperation[];
  /**
   * A string that you can optionally pass in the CreateCertificateProvider request to make sure the
   * request is idempotent.
   */
  clientToken?: string;
  /** Metadata which can be used to manage the certificate provider. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateProvidersRequestSchema: Schema<CertificateProvidersRequest> =
  s.object<CertificateProvidersRequest>(
    {
      lambdaFunctionArn: s.string(),
      accountDefaultForOperations: s.array(s.lazy(() => accountDefaultForOperationSchema)),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
