import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanGatewayVersionSchema, type LoRaWanGatewayVersion } from "./lo-ra-wan-gateway-version.js";

export type LoRaWanGatewayCurrentVersion = {
  currentVersion?: LoRaWanGatewayVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanGatewayCurrentVersionSchema: Schema<LoRaWanGatewayCurrentVersion> =
  s.object<LoRaWanGatewayCurrentVersion>(
    {
      currentVersion: s.optional(s.lazy(() => loRaWanGatewayVersionSchema)),
      _keysMap: {
        currentVersion: "CurrentVersion",
      },
    },
    { additionalProperties: s.json() },
  );
