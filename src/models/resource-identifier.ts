import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  issuerCertificateIdentifierSchema,
  type IssuerCertificateIdentifier,
} from "./issuer-certificate-identifier.js";
import { policyVersionIdentifierSchema, type PolicyVersionIdentifier } from "./policy-version-identifier.js";

export type ResourceIdentifier = {
  /** The ID of the certificate attached to the resource. */
  deviceCertificateId?: string;
  /** The ID of the CA certificate used to authorize the certificate. */
  caCertificateId?: string;
  /** The ID of the Amazon Cognito identity pool. */
  cognitoIdentityPoolId?: string;
  /** The client ID. */
  clientId?: string;
  policyVersionIdentifier?: PolicyVersionIdentifier;
  /** The account with which the resource is associated. */
  account?: string;
  /** The ARN of the IAM role that has overly permissive actions. */
  iamRoleArn?: string;
  /** The ARN of the role alias that has overly permissive actions. */
  roleAliasArn?: string;
  issuerCertificateIdentifier?: IssuerCertificateIdentifier;
  /** The ARN of the identified device certificate. */
  deviceCertificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceIdentifierSchema: Schema<ResourceIdentifier> = s.object<ResourceIdentifier>(
  {
    deviceCertificateId: s.optional(s.string()),
    caCertificateId: s.optional(s.string()),
    cognitoIdentityPoolId: s.optional(s.string()),
    clientId: s.optional(s.string()),
    policyVersionIdentifier: s.optional(s.lazy(() => policyVersionIdentifierSchema)),
    account: s.optional(s.string()),
    iamRoleArn: s.optional(s.string()),
    roleAliasArn: s.optional(s.string()),
    issuerCertificateIdentifier: s.optional(s.lazy(() => issuerCertificateIdentifierSchema)),
    deviceCertificateArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
