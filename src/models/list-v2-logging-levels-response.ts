import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logTargetConfigurationSchema, type LogTargetConfiguration } from "./log-target-configuration.js";

export type ListV2LoggingLevelsResponse = {
  /** The logging configuration for a target. */
  logTargetConfigurations?: LogTargetConfiguration[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listV2LoggingLevelsResponseSchema: Schema<ListV2LoggingLevelsResponse> =
  s.object<ListV2LoggingLevelsResponse>(
    {
      logTargetConfigurations: s.optional(s.array(s.lazy(() => logTargetConfigurationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
