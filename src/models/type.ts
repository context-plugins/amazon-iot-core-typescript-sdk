import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the command parameter. */
export const Type = {
  String: "STRING",
  Integer: "INTEGER",
  Double: "DOUBLE",
  Long: "LONG",
  Unsignedlong: "UNSIGNEDLONG",
  Boolean: "BOOLEAN",
  Binary: "BINARY",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
