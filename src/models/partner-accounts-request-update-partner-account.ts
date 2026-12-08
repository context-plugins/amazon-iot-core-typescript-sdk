import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sidewalkUpdateAccountSchema, type SidewalkUpdateAccount } from "./sidewalk-update-account.js";

export type PartnerAccountsRequestUpdatePartnerAccount = {
  sidewalk: SidewalkUpdateAccount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partnerAccountsRequestUpdatePartnerAccountSchema: Schema<PartnerAccountsRequestUpdatePartnerAccount> =
  s.object<PartnerAccountsRequestUpdatePartnerAccount>(
    {
      sidewalk: sidewalkUpdateAccountSchema,
      _keysMap: {
        sidewalk: "Sidewalk",
      },
    },
    { additionalProperties: s.json() },
  );
