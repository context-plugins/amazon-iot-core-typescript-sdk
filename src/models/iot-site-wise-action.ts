import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  putAssetPropertyValueEntrySchema,
  type PutAssetPropertyValueEntry,
} from "./put-asset-property-value-entry.js";

export type IotSiteWiseAction = {
  /** A list of asset property value entries. */
  putAssetPropertyValueEntries: PutAssetPropertyValueEntry[];
  /**
   * The ARN of the role that grants IoT permission to send an asset property value to IoT SiteWise.
   * ("Action": "iotsitewise:BatchPutAssetPropertyValue"). The trust policy can restrict access to
   * specific asset hierarchy paths.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iotSiteWiseActionSchema: Schema<IotSiteWiseAction> = s.object<IotSiteWiseAction>(
  {
    putAssetPropertyValueEntries: s.array(s.lazy(() => putAssetPropertyValueEntrySchema)),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
