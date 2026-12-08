import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DocumentParameter = {
  /**
   * Key of the map field containing the patterns that need to be replaced in a managed template job
   * document schema.
   */
  key?: string;
  /**
   * Description of the map field containing the patterns that need to be replaced in a managed
   * template job document schema.
   */
  description?: string;
  /**
   * A regular expression of the patterns that need to be replaced in a managed template job
   * document schema.
   */
  regex?: string;
  /**
   * An example illustrating a pattern that need to be replaced in a managed template job document
   * schema.
   */
  example?: string;
  /**
   * Specifies whether a pattern that needs to be replaced in a managed template job document schema
   * is optional or required.
   */
  optional?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentParameterSchema: Schema<DocumentParameter> = s.object<DocumentParameter>(
  {
    key: s.optional(s.string()),
    description: s.optional(s.string()),
    regex: s.optional(s.string()),
    example: s.optional(s.string()),
    optional: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
