import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The namespace of the command. The MQTT reserved topics and validations will be used for command
 * executions according to the namespace setting.
 */
export const NamespaceCommandsRequest = {
  AwsIoT: "AWS-IoT",
  AwsIoTFleetWise: "AWS-IoT-FleetWise",
} as const;
export type NamespaceCommandsRequest =
  | (typeof NamespaceCommandsRequest)[keyof typeof NamespaceCommandsRequest]
  | (string & {});

export const namespaceCommandsRequestSchema: EnumSchema<NamespaceCommandsRequest> =
  s.enumOf<NamespaceCommandsRequest>(NamespaceCommandsRequest);
