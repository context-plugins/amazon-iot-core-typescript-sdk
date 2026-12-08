import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsJsonSubstitutionCommandPreprocessorConfigSchema,
  type AwsJsonSubstitutionCommandPreprocessorConfig,
} from "./aws-json-substitution-command-preprocessor-config.js";

export type CommandPreprocessor = {
  awsJsonSubstitution?: AwsJsonSubstitutionCommandPreprocessorConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandPreprocessorSchema: Schema<CommandPreprocessor> = s.object<CommandPreprocessor>(
  {
    awsJsonSubstitution: s.optional(s.lazy(() => awsJsonSubstitutionCommandPreprocessorConfigSchema)),
  },
  { additionalProperties: s.json() },
);
