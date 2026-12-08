import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sidewalkPositioningSchema, type SidewalkPositioning } from "./sidewalk-positioning.js";

export type SidewalkStartImportInfo = {
  /** The CSV file contained in an S3 bucket that's used for adding devices to an import task. */
  deviceCreationFile?: string;
  /** The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket. */
  role?: string;
  positioning?: SidewalkPositioning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkStartImportInfoSchema: Schema<SidewalkStartImportInfo> =
  s.object<SidewalkStartImportInfo>(
    {
      deviceCreationFile: s.optional(s.string()),
      role: s.optional(s.string()),
      positioning: s.optional(s.lazy(() => sidewalkPositioningSchema)),
      _keysMap: {
        deviceCreationFile: "DeviceCreationFile",
        role: "Role",
        positioning: "Positioning",
      },
    },
    { additionalProperties: s.json() },
  );
