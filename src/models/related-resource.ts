import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdentifierSchema, type ResourceIdentifier } from "./resource-identifier.js";
import {
  resourceTypeRelatedResourceSchema,
  type ResourceTypeRelatedResource,
} from "./resource-type-related-resource.js";

export type RelatedResource = {
  /** The type of resource. */
  resourceType?: ResourceTypeRelatedResource;
  resourceIdentifier?: ResourceIdentifier;
  /** Other information about the resource. */
  additionalInfo?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedResourceSchema: Schema<RelatedResource> = s.object<RelatedResource>(
  {
    resourceType: s.optional(s.lazy(() => resourceTypeRelatedResourceSchema)),
    resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierSchema)),
    additionalInfo: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
