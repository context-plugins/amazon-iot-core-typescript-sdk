import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountDefaultForOperationSchema,
  type AccountDefaultForOperation,
} from "./account-default-for-operation.js";

export type CertificateProvidersRequestUpdateCertificateProvider = {
  /** The Lambda function ARN that's associated with the certificate provider. */
  lambdaFunctionArn?: string;
  /**
   * A list of the operations that the certificate provider will use to generate certificates. Valid
   * value: CreateCertificateFromCsr.
   */
  accountDefaultForOperations?: AccountDefaultForOperation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateProvidersRequestUpdateCertificateProviderSchema: Schema<CertificateProvidersRequestUpdateCertificateProvider> =
  s.object<CertificateProvidersRequestUpdateCertificateProvider>(
    {
      lambdaFunctionArn: s.optional(s.string()),
      accountDefaultForOperations: s.optional(s.array(s.lazy(() => accountDefaultForOperationSchema))),
    },
    { additionalProperties: s.json() },
  );
