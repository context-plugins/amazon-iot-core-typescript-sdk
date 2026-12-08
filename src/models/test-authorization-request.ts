import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authInfoSchema, type AuthInfo } from "./auth-info.js";

export type TestAuthorizationRequest = {
  /**
   * The principal. Valid principals are CertificateArn
   * (arn:aws:iot:region:accountId:cert/certificateId) and CognitoId (region:id).
   */
  principal?: string;
  /** The Cognito identity pool ID. */
  cognitoIdentityPoolId?: string;
  /**
   * A list of authorization info objects. Simulating authorization will create a response for each
   * authInfo object in the list.
   */
  authInfos: AuthInfo[];
  /**
   * When testing custom authorization, the policies specified here are treated as if they are
   * attached to the principal being authorized.
   */
  policyNamesToAdd?: string[];
  /**
   * When testing custom authorization, the policies specified here are treated as if they are not
   * attached to the principal being authorized.
   */
  policyNamesToSkip?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testAuthorizationRequestSchema: Schema<TestAuthorizationRequest> =
  s.object<TestAuthorizationRequest>(
    {
      principal: s.optional(s.string()),
      cognitoIdentityPoolId: s.optional(s.string()),
      authInfos: s.array(s.lazy(() => authInfoSchema)),
      policyNamesToAdd: s.optional(s.array(s.string())),
      policyNamesToSkip: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
