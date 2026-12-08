import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  thingGroupIndexingConfigurationSchema,
  type ThingGroupIndexingConfiguration,
} from "./thing-group-indexing-configuration.js";
import {
  thingIndexingConfigurationSchema,
  type ThingIndexingConfiguration,
} from "./thing-indexing-configuration.js";

export type GetIndexingConfigurationResponse = {
  thingIndexingConfiguration?: ThingIndexingConfiguration;
  thingGroupIndexingConfiguration?: ThingGroupIndexingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIndexingConfigurationResponseSchema: Schema<GetIndexingConfigurationResponse> =
  s.object<GetIndexingConfigurationResponse>(
    {
      thingIndexingConfiguration: s.optional(s.lazy(() => thingIndexingConfigurationSchema)),
      thingGroupIndexingConfiguration: s.optional(s.lazy(() => thingGroupIndexingConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
