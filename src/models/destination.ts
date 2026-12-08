import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3DestinationSchema, type S3Destination } from "./s3-destination.js";

export type Destination = {
  s3Destination?: S3Destination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationSchema: Schema<Destination> = s.object<Destination>(
  {
    s3Destination: s.optional(s.lazy(() => s3DestinationSchema)),
  },
  { additionalProperties: s.json() },
);
