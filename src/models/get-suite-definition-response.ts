import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  suiteDefinitionConfigurationSchema,
  type SuiteDefinitionConfiguration,
} from "./suite-definition-configuration.js";

export type GetSuiteDefinitionResponse = {
  /** Suite definition ID of the suite definition. */
  suiteDefinitionId?: string;
  /** The ARN of the suite definition. */
  suiteDefinitionArn?: string;
  /** Suite definition version of the suite definition. */
  suiteDefinitionVersion?: string;
  /** Latest suite definition version of the suite definition. */
  latestVersion?: string;
  suiteDefinitionConfiguration?: SuiteDefinitionConfiguration;
  /** Date (in Unix epoch time) when the suite definition was created. */
  createdAt?: Date;
  /** Date (in Unix epoch time) when the suite definition was last modified. */
  lastModifiedAt?: Date;
  /** Tags attached to the suite definition. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSuiteDefinitionResponseSchema: Schema<GetSuiteDefinitionResponse> =
  s.object<GetSuiteDefinitionResponse>(
    {
      suiteDefinitionId: s.optional(s.string()),
      suiteDefinitionArn: s.optional(s.string()),
      suiteDefinitionVersion: s.optional(s.string()),
      latestVersion: s.optional(s.string()),
      suiteDefinitionConfiguration: s.optional(s.lazy(() => suiteDefinitionConfigurationSchema)),
      createdAt: s.optional(s.dateTime()),
      lastModifiedAt: s.optional(s.dateTime()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
