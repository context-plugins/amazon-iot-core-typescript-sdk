import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sidewalkAccountInfoWithFingerprintSchema,
  type SidewalkAccountInfoWithFingerprint,
} from "./sidewalk-account-info-with-fingerprint.js";

export type ListPartnerAccountsResponse = {
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** The Sidewalk account credentials. */
  sidewalk?: SidewalkAccountInfoWithFingerprint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPartnerAccountsResponseSchema: Schema<ListPartnerAccountsResponse> =
  s.object<ListPartnerAccountsResponse>(
    {
      nextToken: s.optional(s.string()),
      sidewalk: s.optional(s.array(s.lazy(() => sidewalkAccountInfoWithFingerprintSchema))),
      _keysMap: {
        nextToken: "NextToken",
        sidewalk: "Sidewalk",
      },
    },
    { additionalProperties: s.json() },
  );
