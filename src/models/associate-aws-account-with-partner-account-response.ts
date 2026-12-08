import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sidewalkAccountInfoSchema, type SidewalkAccountInfo } from "./sidewalk-account-info.js";

export type AssociateAwsAccountWithPartnerAccountResponse = {
  sidewalk?: SidewalkAccountInfo;
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateAwsAccountWithPartnerAccountResponseSchema: Schema<AssociateAwsAccountWithPartnerAccountResponse> =
  s.object<AssociateAwsAccountWithPartnerAccountResponse>(
    {
      sidewalk: s.optional(s.lazy(() => sidewalkAccountInfoSchema)),
      arn: s.optional(s.string()),
      _keysMap: {
        sidewalk: "Sidewalk",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
