import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  includeSocketInformationSchema,
  type IncludeSocketInformation,
} from "./include-socket-information.js";

export type ConnectivityFilter = {
  /**
   * A list of fleet indexing APIs for which to enable socket information retrieval. Currently, the
   * only supported value is GET_THING_CONNECTIVITY_DATA.
   */
  includeSocketInformation?: IncludeSocketInformation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectivityFilterSchema: Schema<ConnectivityFilter> = s.object<ConnectivityFilter>(
  {
    includeSocketInformation: s.optional(s.array(s.lazy(() => includeSocketInformationSchema))),
  },
  { additionalProperties: s.json() },
);
