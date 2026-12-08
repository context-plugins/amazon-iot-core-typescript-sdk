import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TaskDefinitionType = {
  Update: "UPDATE",
} as const;
export type TaskDefinitionType = (typeof TaskDefinitionType)[keyof typeof TaskDefinitionType] | (string & {});

export const taskDefinitionTypeSchema: EnumSchema<TaskDefinitionType> =
  s.enumOf<TaskDefinitionType>(TaskDefinitionType);
