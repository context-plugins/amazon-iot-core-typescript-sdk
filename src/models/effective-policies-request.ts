import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EffectivePoliciesRequest = {
  /**
   * The principal. Valid principals are CertificateArn
   * (arn:aws:iot:region:accountId:cert/certificateId), thingGroupArn
   * (arn:aws:iot:region:accountId:thinggroup/groupName) and CognitoId (region:id).
   */
  principal?: string;
  /** The Cognito identity pool ID. */
  cognitoIdentityPoolId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const effectivePoliciesRequestSchema: Schema<EffectivePoliciesRequest> =
  s.object<EffectivePoliciesRequest>(
    {
      principal: s.optional(s.string()),
      cognitoIdentityPoolId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
