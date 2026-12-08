import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanGatewayVersionSchema, type LoRaWanGatewayVersion } from "./lo-ra-wan-gateway-version.js";

export type LoRaWanUpdateGatewayTaskCreate = {
  /** The signature used to verify the update firmware. */
  updateSignature?: string;
  /** The CRC of the signature private key to check. */
  sigKeyCrc?: number;
  currentVersion?: LoRaWanGatewayVersion;
  updateVersion?: LoRaWanGatewayVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanUpdateGatewayTaskCreateSchema: Schema<LoRaWanUpdateGatewayTaskCreate> =
  s.object<LoRaWanUpdateGatewayTaskCreate>(
    {
      updateSignature: s.optional(s.string()),
      sigKeyCrc: s.optional(s.int()),
      currentVersion: s.optional(s.lazy(() => loRaWanGatewayVersionSchema)),
      updateVersion: s.optional(s.lazy(() => loRaWanGatewayVersionSchema)),
      _keysMap: {
        updateSignature: "UpdateSignature",
        sigKeyCrc: "SigKeyCrc",
        currentVersion: "CurrentVersion",
        updateVersion: "UpdateVersion",
      },
    },
    { additionalProperties: s.json() },
  );
