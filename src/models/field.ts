import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeAwsIoTIndexingApiSchema, type TypeAwsIoTIndexingApi } from "./type-aws-io-tindexing-api.js";

export type Field = {
  /** The name of the field. */
  name?: string;
  /** The data type of the field. */
  type?: TypeAwsIoTIndexingApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSchema: Schema<Field> = s.object<Field>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAwsIoTIndexingApiSchema)),
  },
  { additionalProperties: s.json() },
);
