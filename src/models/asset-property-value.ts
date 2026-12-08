import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetPropertyTimestampSchema, type AssetPropertyTimestamp } from "./asset-property-timestamp.js";
import { assetPropertyVariantSchema, type AssetPropertyVariant } from "./asset-property-variant.js";

export type AssetPropertyValue = {
  /** Exactly one member is set. */
  value: AssetPropertyVariant;
  timestamp: AssetPropertyTimestamp;
  /**
   * Optional. A string that describes the quality of the value. Accepts substitution templates.
   * Must be GOOD, BAD, or UNCERTAIN.
   */
  quality?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetPropertyValueSchema: Schema<AssetPropertyValue> = s.object<AssetPropertyValue>(
  {
    value: assetPropertyVariantSchema,
    timestamp: assetPropertyTimestampSchema,
    quality: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
