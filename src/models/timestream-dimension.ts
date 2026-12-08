import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimestreamDimension = {
  /**
   * The metadata dimension name. This is the name of the column in the Amazon Timestream database
   * table record. Dimensions cannot be named: measure_name, measure_value, or time. These names are
   * reserved. Dimension names cannot start with ts_ or measure_value and they cannot contain the
   * colon (:) character.
   */
  name: string;
  /** The value to write in this column of the database record. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestreamDimensionSchema: Schema<TimestreamDimension> = s.object<TimestreamDimension>(
  {
    name: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
