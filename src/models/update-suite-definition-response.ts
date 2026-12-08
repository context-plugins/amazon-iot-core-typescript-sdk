import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSuiteDefinitionResponse = {
  /** Suite definition ID of the updated test suite. */
  suiteDefinitionId?: string;
  /** Amazon Resource Name (ARN) of the updated test suite. */
  suiteDefinitionArn?: string;
  /** Updates the suite definition name. This is a required parameter. */
  suiteDefinitionName?: string;
  /** Suite definition version of the updated test suite. */
  suiteDefinitionVersion?: string;
  /** Timestamp of when the test suite was created. */
  createdAt?: Date;
  /** Timestamp of when the test suite was updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSuiteDefinitionResponseSchema: Schema<UpdateSuiteDefinitionResponse> =
  s.object<UpdateSuiteDefinitionResponse>(
    {
      suiteDefinitionId: s.optional(s.string()),
      suiteDefinitionArn: s.optional(s.string()),
      suiteDefinitionName: s.optional(s.string()),
      suiteDefinitionVersion: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
