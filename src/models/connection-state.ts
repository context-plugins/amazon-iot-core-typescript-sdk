import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTOperationsApiSchema,
  type StatusAwsIoTOperationsApi,
} from "./status-aws-io-toperations-api.js";

export type ConnectionState = {
  /** The connection status of the tunnel. Valid values are CONNECTED and DISCONNECTED. */
  status?: StatusAwsIoTOperationsApi;
  /** The last time the connection status was updated. */
  lastUpdatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionStateSchema: Schema<ConnectionState> = s.object<ConnectionState>(
  {
    status: s.optional(s.lazy(() => statusAwsIoTOperationsApiSchema)),
    lastUpdatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
