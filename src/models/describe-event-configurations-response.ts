import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";

export type DescribeEventConfigurationsResponse = {
  /** The event configurations. */
  eventConfigurations?: Record<string, Configuration>;
  /** The creation date of the event configuration. */
  creationDate?: Date;
  /** The date the event configurations were last modified. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventConfigurationsResponseSchema: Schema<DescribeEventConfigurationsResponse> =
  s.object<DescribeEventConfigurationsResponse>(
    {
      eventConfigurations: s.optional(
        s.record(
          s.string(),
          s.lazy(() => configurationSchema),
        ),
      ),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
