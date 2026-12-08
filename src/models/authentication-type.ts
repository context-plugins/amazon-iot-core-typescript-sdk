import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An enumerated string that speciﬁes the authentication type. CUSTOM_AUTH_X509 - Use custom
 * authentication and authorization with additional details from the X.509 client certificate.
 * CUSTOM_AUTH - Use custom authentication and authorization. For more information, see Custom
 * authentication and authorization. AWS_X509 - Use X.509 client certificates without custom
 * authentication and authorization. For more information, see X.509 client certificates. AWS_SIGV4
 * - Use Amazon Web Services Signature Version 4. For more information, see IAM users, groups, and
 * roles. DEFAULT - Use a combination of port
 */
export const AuthenticationType = {
  CustomAuthX509: "CUSTOM_AUTH_X509",
  CustomAuth: "CUSTOM_AUTH",
  AwsX509: "AWS_X509",
  AwsSigv4: "AWS_SIGV4",
  Default: "DEFAULT",
} as const;
export type AuthenticationType = (typeof AuthenticationType)[keyof typeof AuthenticationType] | (string & {});

export const authenticationTypeSchema: EnumSchema<AuthenticationType> =
  s.enumOf<AuthenticationType>(AuthenticationType);
