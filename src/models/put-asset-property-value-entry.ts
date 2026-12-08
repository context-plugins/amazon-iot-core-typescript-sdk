import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetPropertyValueSchema, type AssetPropertyValue } from "./asset-property-value.js";

export type PutAssetPropertyValueEntry = {
  /**
   * Optional. A unique identifier for this entry that you can define to better track which message
   * caused an error in case of failure. Accepts substitution templates. Defaults to a new UUID.
   */
  entryId?: string;
  /**
   * The ID of the IoT SiteWise asset. You must specify either a propertyAlias or both an aliasId
   * and a propertyId. Accepts substitution templates.
   */
  assetId?: string;
  /**
   * The ID of the asset's property. You must specify either a propertyAlias or both an aliasId and
   * a propertyId. Accepts substitution templates.
   */
  propertyId?: string;
  /**
   * The name of the property alias associated with your asset property. You must specify either a
   * propertyAlias or both an aliasId and a propertyId. Accepts substitution templates.
   */
  propertyAlias?: string;
  /**
   * A list of property values to insert that each contain timestamp, quality, and value (TQV)
   * information.
   */
  propertyValues: AssetPropertyValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAssetPropertyValueEntrySchema: Schema<PutAssetPropertyValueEntry> =
  s.object<PutAssetPropertyValueEntry>(
    {
      entryId: s.optional(s.string()),
      assetId: s.optional(s.string()),
      propertyId: s.optional(s.string()),
      propertyAlias: s.optional(s.string()),
      propertyValues: s.array(s.lazy(() => assetPropertyValueSchema)),
    },
    { additionalProperties: s.json() },
  );
