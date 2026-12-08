import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePackageResponse = {
  /** The name of the software package. */
  packageName?: string;
  /** The Amazon Resource Name (ARN) for the package. */
  packageArn?: string;
  /** The package description. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPackageResponseSchema: Schema<CreatePackageResponse> = s.object<CreatePackageResponse>(
  {
    packageName: s.optional(s.string()),
    packageArn: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
