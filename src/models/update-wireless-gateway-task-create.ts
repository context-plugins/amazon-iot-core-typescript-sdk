import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanUpdateGatewayTaskCreateSchema,
  type LoRaWanUpdateGatewayTaskCreate,
} from "./lo-ra-wan-update-gateway-task-create.js";

export type UpdateWirelessGatewayTaskCreate = {
  /** The link to the S3 bucket. */
  updateDataSource?: string;
  /** The IAM role used to read data from the S3 bucket. */
  updateDataRole?: string;
  loRaWan?: LoRaWanUpdateGatewayTaskCreate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWirelessGatewayTaskCreateSchema: Schema<UpdateWirelessGatewayTaskCreate> =
  s.object<UpdateWirelessGatewayTaskCreate>(
    {
      updateDataSource: s.optional(s.string()),
      updateDataRole: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanUpdateGatewayTaskCreateSchema)),
      _keysMap: {
        updateDataSource: "UpdateDataSource",
        updateDataRole: "UpdateDataRole",
        loRaWan: "LoRaWAN",
      },
    },
    { additionalProperties: s.json() },
  );
