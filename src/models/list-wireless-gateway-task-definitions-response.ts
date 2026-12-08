import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateWirelessGatewayTaskEntrySchema,
  type UpdateWirelessGatewayTaskEntry,
} from "./update-wireless-gateway-task-entry.js";

export type ListWirelessGatewayTaskDefinitionsResponse = {
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** The list of task definitions. */
  taskDefinitions?: UpdateWirelessGatewayTaskEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWirelessGatewayTaskDefinitionsResponseSchema: Schema<ListWirelessGatewayTaskDefinitionsResponse> =
  s.object<ListWirelessGatewayTaskDefinitionsResponse>(
    {
      nextToken: s.optional(s.string()),
      taskDefinitions: s.optional(s.array(s.lazy(() => updateWirelessGatewayTaskEntrySchema))),
      _keysMap: {
        nextToken: "NextToken",
        taskDefinitions: "TaskDefinitions",
      },
    },
    { additionalProperties: s.json() },
  );
