import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanUpdateGatewayTaskEntrySchema,
  type LoRaWanUpdateGatewayTaskEntry,
} from "./lo-ra-wan-update-gateway-task-entry.js";

export type UpdateWirelessGatewayTaskEntry = {
  /** The ID of the new wireless gateway task entry. */
  id?: string;
  loRaWan?: LoRaWanUpdateGatewayTaskEntry;
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWirelessGatewayTaskEntrySchema: Schema<UpdateWirelessGatewayTaskEntry> =
  s.object<UpdateWirelessGatewayTaskEntry>(
    {
      id: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanUpdateGatewayTaskEntrySchema)),
      arn: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        loRaWan: "LoRaWAN",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
