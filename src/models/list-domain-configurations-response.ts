import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  domainConfigurationSummarySchema,
  type DomainConfigurationSummary,
} from "./domain-configuration-summary.js";

export type ListDomainConfigurationsResponse = {
  /** A list of objects that contain summary information about the user's domain configurations. */
  domainConfigurations?: DomainConfigurationSummary[];
  /** The marker for the next set of results. */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDomainConfigurationsResponseSchema: Schema<ListDomainConfigurationsResponse> =
  s.object<ListDomainConfigurationsResponse>(
    {
      domainConfigurations: s.optional(s.array(s.lazy(() => domainConfigurationSummarySchema))),
      nextMarker: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
