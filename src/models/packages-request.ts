import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PackagesRequest = {
  /**
   * A summary of the package being created. This can be used to outline the package's contents or
   * purpose.
   */
  description?: string;
  /** Metadata that can be used to manage the package. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packagesRequestSchema: Schema<PackagesRequest> = s.object<PackagesRequest>(
  {
    description: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
