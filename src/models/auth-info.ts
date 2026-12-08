import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionTypeAwsIoTTestAuthorizationApiSchema,
  type ActionTypeAwsIoTTestAuthorizationApi,
} from "./action-type-aws-io-ttest-authorization-api.js";

export type AuthInfo = {
  /** The type of action for which the principal is being authorized. */
  actionType?: ActionTypeAwsIoTTestAuthorizationApi;
  /** The resources for which the principal is being authorized to perform the specified action. */
  resources: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authInfoSchema: Schema<AuthInfo> = s.object<AuthInfo>(
  {
    actionType: s.optional(s.lazy(() => actionTypeAwsIoTTestAuthorizationApiSchema)),
    resources: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
