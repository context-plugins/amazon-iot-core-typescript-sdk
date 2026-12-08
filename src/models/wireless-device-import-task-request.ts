import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sidewalkUpdateImportInfoSchema,
  type SidewalkUpdateImportInfo,
} from "./sidewalk-update-import-info.js";

export type WirelessDeviceImportTaskRequest = {
  sidewalk: SidewalkUpdateImportInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessDeviceImportTaskRequestSchema: Schema<WirelessDeviceImportTaskRequest> =
  s.object<WirelessDeviceImportTaskRequest>(
    {
      sidewalk: sidewalkUpdateImportInfoSchema,
      _keysMap: {
        sidewalk: "Sidewalk",
      },
    },
    { additionalProperties: s.json() },
  );
