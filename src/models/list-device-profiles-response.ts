import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceProfileSchema, type DeviceProfile } from "./device-profile.js";

export type ListDeviceProfilesResponse = {
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** The list of device profiles. */
  deviceProfileList?: DeviceProfile[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDeviceProfilesResponseSchema: Schema<ListDeviceProfilesResponse> =
  s.object<ListDeviceProfilesResponse>(
    {
      nextToken: s.optional(s.string()),
      deviceProfileList: s.optional(s.array(s.lazy(() => deviceProfileSchema))),
      _keysMap: {
        nextToken: "NextToken",
        deviceProfileList: "DeviceProfileList",
      },
    },
    { additionalProperties: s.json() },
  );
