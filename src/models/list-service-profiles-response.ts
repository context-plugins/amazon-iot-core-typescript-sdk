import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceProfileSchema, type ServiceProfile } from "./service-profile.js";

export type ListServiceProfilesResponse = {
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** The list of service profiles. */
  serviceProfileList?: ServiceProfile[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServiceProfilesResponseSchema: Schema<ListServiceProfilesResponse> =
  s.object<ListServiceProfilesResponse>(
    {
      nextToken: s.optional(s.string()),
      serviceProfileList: s.optional(s.array(s.lazy(() => serviceProfileSchema))),
      _keysMap: {
        nextToken: "NextToken",
        serviceProfileList: "ServiceProfileList",
      },
    },
    { additionalProperties: s.json() },
  );
