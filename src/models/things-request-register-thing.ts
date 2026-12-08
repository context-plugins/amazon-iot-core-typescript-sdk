import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingsRequestRegisterThing = {
  /**
   * The provisioning template. See Provisioning Devices That Have Device Certificates for more
   * information.
   */
  templateBody: string;
  /** The parameters for provisioning a thing. See Provisioning Templates for more information. */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingsRequestRegisterThingSchema: Schema<ThingsRequestRegisterThing> =
  s.object<ThingsRequestRegisterThing>(
    {
      templateBody: s.string(),
      parameters: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
