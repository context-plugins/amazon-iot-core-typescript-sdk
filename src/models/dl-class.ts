import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DlClass = {
  ClassB: "ClassB",
  ClassC: "ClassC",
} as const;
export type DlClass = (typeof DlClass)[keyof typeof DlClass] | (string & {});

export const dlClassSchema: EnumSchema<DlClass> = s.enumOf<DlClass>(DlClass);
