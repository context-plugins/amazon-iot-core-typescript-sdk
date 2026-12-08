import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  positionConfigurationItemSchema,
  type PositionConfigurationItem,
} from "./position-configuration-item.js";

export type ListPositionConfigurationsResponse = {
  /** A list of position configurations. */
  positionConfigurationList?: PositionConfigurationItem[];
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPositionConfigurationsResponseSchema: Schema<ListPositionConfigurationsResponse> =
  s.object<ListPositionConfigurationsResponse>(
    {
      positionConfigurationList: s.optional(s.array(s.lazy(() => positionConfigurationItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        positionConfigurationList: "PositionConfigurationList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
