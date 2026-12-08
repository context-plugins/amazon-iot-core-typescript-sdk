import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSuiteDefinitionResponse = {
  /** The UUID of the test suite created. */
  suiteDefinitionId?: string;
  /** The Amazon Resource Name (ARN) of the test suite. */
  suiteDefinitionArn?: string;
  /** The suite definition name of the test suite. This is a required parameter. */
  suiteDefinitionName?: string;
  /** The timestamp of when the test suite was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSuiteDefinitionResponseSchema: Schema<CreateSuiteDefinitionResponse> =
  s.object<CreateSuiteDefinitionResponse>(
    {
      suiteDefinitionId: s.optional(s.string()),
      suiteDefinitionArn: s.optional(s.string()),
      suiteDefinitionName: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
