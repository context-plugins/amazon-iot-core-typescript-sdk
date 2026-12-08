import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SidewalkUpdateImportInfo = {
  /**
   * The CSV file contained in an S3 bucket that's used for appending devices to an existing import
   * task.
   */
  deviceCreationFile?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkUpdateImportInfoSchema: Schema<SidewalkUpdateImportInfo> =
  s.object<SidewalkUpdateImportInfo>(
    {
      deviceCreationFile: s.optional(s.string()),
      _keysMap: {
        deviceCreationFile: "DeviceCreationFile",
      },
    },
    { additionalProperties: s.json() },
  );
