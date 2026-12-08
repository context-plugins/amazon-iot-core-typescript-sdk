import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type AssetPropertyVariant = {
  /** Optional. The string value of the value entry. Accepts substitution templates. */
  stringValue?: string;
  /**
   * Optional. A string that contains the integer value of the value entry. Accepts substitution
   * templates.
   */
  integerValue?: string;
  /**
   * Optional. A string that contains the double value of the value entry. Accepts substitution
   * templates.
   */
  doubleValue?: string;
  /**
   * Optional. A string that contains the boolean value (true or false) of the value entry. Accepts
   * substitution templates.
   */
  booleanValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetPropertyVariantSchema: Schema<AssetPropertyVariant> = s.object<AssetPropertyVariant>(
  {
    stringValue: s.optional(s.string()),
    integerValue: s.optional(s.string()),
    doubleValue: s.optional(s.string()),
    booleanValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
