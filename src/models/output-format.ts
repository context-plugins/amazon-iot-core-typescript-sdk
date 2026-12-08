import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Converts the command preprocessor result to the format defined by this parameter, before sending
 * it to the device.
 */
export const OutputFormat = {
  Json: "JSON",
  Cbor: "CBOR",
} as const;
export type OutputFormat = (typeof OutputFormat)[keyof typeof OutputFormat] | (string & {});

export const outputFormatSchema: EnumSchema<OutputFormat> = s.enumOf<OutputFormat>(OutputFormat);
