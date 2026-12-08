import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thingConnectivitySchema, type ThingConnectivity } from "./thing-connectivity.js";

export type ThingDocument = {
  /** The thing name. */
  thingName?: string;
  /** The thing ID. */
  thingId?: string;
  /** The thing type name. */
  thingTypeName?: string;
  /** Thing group and billing group names. */
  thingGroupNames?: string[];
  /** The attributes. */
  attributes?: Record<string, string>;
  /**
   * The unnamed shadow and named shadow. For more information about shadows, see IoT Device Shadow
   * service.
   */
  shadow?: string;
  /**
   * Contains Device Defender data. For more information about Device Defender, see Device Defender.
   */
  deviceDefender?: string;
  connectivity?: ThingConnectivity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingDocumentSchema: Schema<ThingDocument> = s.object<ThingDocument>(
  {
    thingName: s.optional(s.string()),
    thingId: s.optional(s.string()),
    thingTypeName: s.optional(s.string()),
    thingGroupNames: s.optional(s.array(s.string())),
    attributes: s.optional(s.record(s.string(), s.string())),
    shadow: s.optional(s.string()),
    deviceDefender: s.optional(s.string()),
    connectivity: s.optional(s.lazy(() => thingConnectivitySchema)),
  },
  { additionalProperties: s.json() },
);
