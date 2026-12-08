import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The errorCode representing the validation failure error if the SBOM validation failed. */
export const ErrorCode = {
  IncompatibleFormat: "INCOMPATIBLE_FORMAT",
  FileSizeLimitExceeded: "FILE_SIZE_LIMIT_EXCEEDED",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
