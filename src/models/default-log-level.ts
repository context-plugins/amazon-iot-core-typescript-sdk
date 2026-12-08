import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DefaultLogLevel = {
  Info: "INFO",
  Error: "ERROR",
  Disabled: "DISABLED",
} as const;
export type DefaultLogLevel = (typeof DefaultLogLevel)[keyof typeof DefaultLogLevel] | (string & {});

export const defaultLogLevelSchema: EnumSchema<DefaultLogLevel> = s.enumOf<DefaultLogLevel>(DefaultLogLevel);
