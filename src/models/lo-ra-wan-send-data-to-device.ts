import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participatingGatewaysSchema, type ParticipatingGateways } from "./participating-gateways.js";

export type LoRaWanSendDataToDevice = {
  fPort?: number;
  participatingGateways?: ParticipatingGateways;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanSendDataToDeviceSchema: Schema<LoRaWanSendDataToDevice> =
  s.object<LoRaWanSendDataToDevice>(
    {
      fPort: s.optional(s.int()),
      participatingGateways: s.optional(s.lazy(() => participatingGatewaysSchema)),
      _keysMap: {
        fPort: "FPort",
        participatingGateways: "ParticipatingGateways",
      },
    },
    { additionalProperties: s.json() },
  );
