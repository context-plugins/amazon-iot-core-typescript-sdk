import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NamespaceListCommands = {
  AwsIoT: "AWS-IoT",
  AwsIoTFleetWise: "AWS-IoT-FleetWise",
} as const;
export type NamespaceListCommands =
  | (typeof NamespaceListCommands)[keyof typeof NamespaceListCommands]
  | (string & {});

export const namespaceListCommandsSchema: EnumSchema<NamespaceListCommands> =
  s.enumOf<NamespaceListCommands>(NamespaceListCommands);
