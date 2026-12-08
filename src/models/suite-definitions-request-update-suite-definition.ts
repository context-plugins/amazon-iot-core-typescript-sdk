import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  suiteDefinitionConfigurationSchema,
  type SuiteDefinitionConfiguration,
} from "./suite-definition-configuration.js";

export type SuiteDefinitionsRequestUpdateSuiteDefinition = {
  suiteDefinitionConfiguration: SuiteDefinitionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suiteDefinitionsRequestUpdateSuiteDefinitionSchema: Schema<SuiteDefinitionsRequestUpdateSuiteDefinition> =
  s.object<SuiteDefinitionsRequestUpdateSuiteDefinition>(
    {
      suiteDefinitionConfiguration: suiteDefinitionConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
