import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The default logging level. */
export const DefaultLogLevelV2LoggingOptionsRequest = {
  Debug: "DEBUG",
  Info: "INFO",
  Error: "ERROR",
  Warn: "WARN",
  Disabled: "DISABLED",
} as const;
export type DefaultLogLevelV2LoggingOptionsRequest =
  | (typeof DefaultLogLevelV2LoggingOptionsRequest)[keyof typeof DefaultLogLevelV2LoggingOptionsRequest]
  | (string & {});

export const defaultLogLevelV2LoggingOptionsRequestSchema: EnumSchema<DefaultLogLevelV2LoggingOptionsRequest> =
  s.enumOf<DefaultLogLevelV2LoggingOptionsRequest>(DefaultLogLevelV2LoggingOptionsRequest);
