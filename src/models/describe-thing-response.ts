import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeThingResponse = {
  /**
   * The default MQTT client ID. For a typical device, the thing name is also used as the default
   * MQTT client ID. Although we don’t require a mapping between a thing's registry name and its use
   * of MQTT client IDs, certificates, or shadow state, we recommend that you choose a thing name
   * and use it as the MQTT client ID for the registry and the Device Shadow service. This lets you
   * better organize your IoT fleet without removing the flexibility of the underlying device
   * certificate model or shadows.
   */
  defaultClientId?: string;
  /** The name of the thing. */
  thingName?: string;
  /** The ID of the thing to describe. */
  thingId?: string;
  /** The ARN of the thing to describe. */
  thingArn?: string;
  /** The thing type name. */
  thingTypeName?: string;
  /** The thing attributes. */
  attributes?: Record<string, string>;
  /**
   * The current version of the thing record in the registry. To avoid unintentional changes to the
   * information in the registry, you can pass the version information in the expectedVersion
   * parameter of the UpdateThing and DeleteThing calls.
   */
  version?: number;
  /** The name of the billing group the thing belongs to. */
  billingGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeThingResponseSchema: Schema<DescribeThingResponse> = s.object<DescribeThingResponse>(
  {
    defaultClientId: s.optional(s.string()),
    thingName: s.optional(s.string()),
    thingId: s.optional(s.string()),
    thingArn: s.optional(s.string()),
    thingTypeName: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    version: s.optional(s.int()),
    billingGroupName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
