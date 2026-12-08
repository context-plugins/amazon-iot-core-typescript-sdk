import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartSingleWirelessDeviceImportTaskResponse = {
  /** The import task ID. */
  id?: string;
  /** The ARN (Amazon Resource Name) of the import task. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSingleWirelessDeviceImportTaskResponseSchema: Schema<StartSingleWirelessDeviceImportTaskResponse> =
  s.object<StartSingleWirelessDeviceImportTaskResponse>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
