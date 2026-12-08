import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoRaWanMulticastSession = {
  dlDr?: number;
  dlFreq?: number;
  sessionStartTime?: Date;
  sessionTimeout?: number;
  /** The PingSlotPeriod value. */
  pingSlotPeriod?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanMulticastSessionSchema: Schema<LoRaWanMulticastSession> =
  s.object<LoRaWanMulticastSession>(
    {
      dlDr: s.optional(s.int()),
      dlFreq: s.optional(s.int()),
      sessionStartTime: s.optional(s.dateTime()),
      sessionTimeout: s.optional(s.int()),
      pingSlotPeriod: s.optional(s.int()),
      _keysMap: {
        dlDr: "DlDr",
        dlFreq: "DlFreq",
        sessionStartTime: "SessionStartTime",
        sessionTimeout: "SessionTimeout",
        pingSlotPeriod: "PingSlotPeriod",
      },
    },
    { additionalProperties: s.json() },
  );
