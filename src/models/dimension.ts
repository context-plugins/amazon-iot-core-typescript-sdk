import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAwsIoTOperationsApiSchema,
  type NameAwsIoTOperationsApi,
} from "./name-aws-io-toperations-api.js";

export type Dimension = {
  /** The name of the dimension. */
  name?: NameAwsIoTOperationsApi;
  /** The dimension's value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionSchema: Schema<Dimension> = s.object<Dimension>(
  {
    name: s.optional(s.lazy(() => nameAwsIoTOperationsApiSchema)),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
