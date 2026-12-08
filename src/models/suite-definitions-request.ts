import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  suiteDefinitionConfigurationSchema,
  type SuiteDefinitionConfiguration,
} from "./suite-definition-configuration.js";

export type SuiteDefinitionsRequest = {
  suiteDefinitionConfiguration: SuiteDefinitionConfiguration;
  /** The tags to be attached to the suite definition. */
  tags?: Record<string, string>;
  /**
   * The client token for the test suite definition creation. This token is used for tracking test
   * suite definition creation using retries and obtaining its status. This parameter is optional.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suiteDefinitionsRequestSchema: Schema<SuiteDefinitionsRequest> =
  s.object<SuiteDefinitionsRequest>(
    {
      suiteDefinitionConfiguration: suiteDefinitionConfigurationSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
