import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsIoTDimensionsApiSchema,
  type TypeAwsIoTDimensionsApi,
} from "./type-aws-io-tdimensions-api.js";

export type UpdateDimensionResponse = {
  /** A unique identifier for the dimension. */
  name?: string;
  /** The Amazon Resource Name (ARN)of the created dimension. */
  arn?: string;
  /** The type of the dimension. */
  type?: TypeAwsIoTDimensionsApi;
  /**
   * The value or list of values used to scope the dimension. For example, for topic filters, this
   * is the pattern used to match the MQTT topic name.
   */
  stringValues?: string[];
  /** The date and time, in milliseconds since epoch, when the dimension was initially created. */
  creationDate?: Date;
  /**
   * The date and time, in milliseconds since epoch, when the dimension was most recently updated.
   */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDimensionResponseSchema: Schema<UpdateDimensionResponse> =
  s.object<UpdateDimensionResponse>(
    {
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeAwsIoTDimensionsApiSchema)),
      stringValues: s.optional(s.array(s.string())),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
