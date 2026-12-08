import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sidewalkPositioningSchema, type SidewalkPositioning } from "./sidewalk-positioning.js";

export type SidewalkGetStartImportInfo = {
  /** List of Sidewalk devices that are added to the import task. */
  deviceCreationFileList?: string[];
  /** The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket. */
  role?: string;
  positioning?: SidewalkPositioning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkGetStartImportInfoSchema: Schema<SidewalkGetStartImportInfo> =
  s.object<SidewalkGetStartImportInfo>(
    {
      deviceCreationFileList: s.optional(s.array(s.string())),
      role: s.optional(s.string()),
      positioning: s.optional(s.lazy(() => sidewalkPositioningSchema)),
      _keysMap: {
        deviceCreationFileList: "DeviceCreationFileList",
        role: "Role",
        positioning: "Positioning",
      },
    },
    { additionalProperties: s.json() },
  );
