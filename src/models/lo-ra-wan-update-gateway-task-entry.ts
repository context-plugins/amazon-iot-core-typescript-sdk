import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanGatewayVersionSchema, type LoRaWanGatewayVersion } from "./lo-ra-wan-gateway-version.js";

export type LoRaWanUpdateGatewayTaskEntry = {
  currentVersion?: LoRaWanGatewayVersion;
  updateVersion?: LoRaWanGatewayVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanUpdateGatewayTaskEntrySchema: Schema<LoRaWanUpdateGatewayTaskEntry> =
  s.object<LoRaWanUpdateGatewayTaskEntry>(
    {
      currentVersion: s.optional(s.lazy(() => loRaWanGatewayVersionSchema)),
      updateVersion: s.optional(s.lazy(() => loRaWanGatewayVersionSchema)),
      _keysMap: {
        currentVersion: "CurrentVersion",
        updateVersion: "UpdateVersion",
      },
    },
    { additionalProperties: s.json() },
  );
