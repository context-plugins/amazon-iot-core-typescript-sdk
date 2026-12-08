import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of action for which the principal is being authorized. */
export const ActionTypeAwsIoTTestAuthorizationApi = {
  Publish: "PUBLISH",
  Subscribe: "SUBSCRIBE",
  Receive: "RECEIVE",
  Connect: "CONNECT",
} as const;
export type ActionTypeAwsIoTTestAuthorizationApi =
  | (typeof ActionTypeAwsIoTTestAuthorizationApi)[keyof typeof ActionTypeAwsIoTTestAuthorizationApi]
  | (string & {});

export const actionTypeAwsIoTTestAuthorizationApiSchema: EnumSchema<ActionTypeAwsIoTTestAuthorizationApi> =
  s.enumOf<ActionTypeAwsIoTTestAuthorizationApi>(ActionTypeAwsIoTTestAuthorizationApi);
