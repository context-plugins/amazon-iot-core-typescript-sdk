import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdentifierSchema, type ResourceIdentifier } from "./resource-identifier.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type NonCompliantResource = {
  /** The type of the noncompliant resource. */
  resourceType?: ResourceType;
  resourceIdentifier?: ResourceIdentifier;
  /** Other information about the noncompliant resource. */
  additionalInfo?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nonCompliantResourceSchema: Schema<NonCompliantResource> = s.object<NonCompliantResource>(
  {
    resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
    resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierSchema)),
    additionalInfo: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
