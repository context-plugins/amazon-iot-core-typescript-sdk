import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputFormatSchema, type OutputFormat } from "./output-format.js";

export type AwsJsonSubstitutionCommandPreprocessorConfig = {
  /**
   * Converts the command preprocessor result to the format defined by this parameter, before
   * sending it to the device.
   */
  outputFormat: OutputFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsJsonSubstitutionCommandPreprocessorConfigSchema: Schema<AwsJsonSubstitutionCommandPreprocessorConfig> =
  s.object<AwsJsonSubstitutionCommandPreprocessorConfig>(
    {
      outputFormat: outputFormatSchema,
    },
    { additionalProperties: s.json() },
  );
