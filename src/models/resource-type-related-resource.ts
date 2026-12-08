import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource. */
export const ResourceTypeRelatedResource = {
  DeviceCertificate: "DEVICE_CERTIFICATE",
  CaCertificate: "CA_CERTIFICATE",
  IotPolicy: "IOT_POLICY",
  CognitoIdentityPool: "COGNITO_IDENTITY_POOL",
  ClientId: "CLIENT_ID",
  AccountSettings: "ACCOUNT_SETTINGS",
  RoleAlias: "ROLE_ALIAS",
  IamRole: "IAM_ROLE",
  IssuerCertificate: "ISSUER_CERTIFICATE",
} as const;
export type ResourceTypeRelatedResource =
  | (typeof ResourceTypeRelatedResource)[keyof typeof ResourceTypeRelatedResource]
  | (string & {});

export const resourceTypeRelatedResourceSchema: EnumSchema<ResourceTypeRelatedResource> =
  s.enumOf<ResourceTypeRelatedResource>(ResourceTypeRelatedResource);
