import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSigningSchema, type CodeSigning } from "./code-signing.js";
import { fileLocationSchema, type FileLocation } from "./file-location.js";

export type OtaUpdateFile = {
  /** The name of the file. */
  fileName?: string;
  /**
   * An integer value you can include in the job document to allow your devices to identify the type
   * of file received from the cloud.
   */
  fileType?: number;
  /** The file version. */
  fileVersion?: string;
  fileLocation?: FileLocation;
  codeSigning?: CodeSigning;
  /**
   * A list of name-attribute pairs. They won't be sent to devices as a part of the Job document.
   */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const otaUpdateFileSchema: Schema<OtaUpdateFile> = s.object<OtaUpdateFile>(
  {
    fileName: s.optional(s.string()),
    fileType: s.optional(s.int()),
    fileVersion: s.optional(s.string()),
    fileLocation: s.optional(s.lazy(() => fileLocationSchema)),
    codeSigning: s.optional(s.lazy(() => codeSigningSchema)),
    attributes: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
