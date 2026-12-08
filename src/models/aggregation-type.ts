import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";

export type AggregationType = {
  /** The name of the aggregation type. */
  name: Name;
  /** A list of the values of aggregation types. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregationTypeSchema: Schema<AggregationType> = s.object<AggregationType>(
  {
    name: nameSchema,
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
