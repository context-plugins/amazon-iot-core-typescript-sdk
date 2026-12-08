import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sidewalkAccountInfoWithFingerprintSchema,
  type SidewalkAccountInfoWithFingerprint,
} from "./sidewalk-account-info-with-fingerprint.js";

export type GetPartnerAccountResponse = {
  sidewalk?: SidewalkAccountInfoWithFingerprint;
  /** Whether the partner account is linked to the AWS account. */
  accountLinked?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPartnerAccountResponseSchema: Schema<GetPartnerAccountResponse> =
  s.object<GetPartnerAccountResponse>(
    {
      sidewalk: s.optional(s.lazy(() => sidewalkAccountInfoWithFingerprintSchema)),
      accountLinked: s.optional(s.boolean()),
      _keysMap: {
        sidewalk: "Sidewalk",
        accountLinked: "AccountLinked",
      },
    },
    { additionalProperties: s.json() },
  );
