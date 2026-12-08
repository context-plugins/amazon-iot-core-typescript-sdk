import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  wirelessDeviceImportTaskSchema,
  type WirelessDeviceImportTask,
} from "./wireless-device-import-task.js";

export type ListWirelessDeviceImportTasksResponse = {
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /**
   * List of import tasks and summary information of onboarding status of devices in each import
   * task.
   */
  wirelessDeviceImportTaskList?: WirelessDeviceImportTask[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWirelessDeviceImportTasksResponseSchema: Schema<ListWirelessDeviceImportTasksResponse> =
  s.object<ListWirelessDeviceImportTasksResponse>(
    {
      nextToken: s.optional(s.string()),
      wirelessDeviceImportTaskList: s.optional(s.array(s.lazy(() => wirelessDeviceImportTaskSchema))),
      _keysMap: {
        nextToken: "NextToken",
        wirelessDeviceImportTaskList: "WirelessDeviceImportTaskList",
      },
    },
    { additionalProperties: s.json() },
  );
