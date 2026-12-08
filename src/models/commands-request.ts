import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commandParameterSchema, type CommandParameter } from "./command-parameter.js";
import { commandPayloadSchema, type CommandPayload } from "./command-payload.js";
import { commandPreprocessorSchema, type CommandPreprocessor } from "./command-preprocessor.js";
import {
  namespaceCommandsRequestSchema,
  type NamespaceCommandsRequest,
} from "./namespace-commands-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type CommandsRequest = {
  /**
   * The namespace of the command. The MQTT reserved topics and validations will be used for command
   * executions according to the namespace setting.
   */
  namespace?: NamespaceCommandsRequest;
  /**
   * The user-friendly name in the console for the command. This name doesn't have to be unique. You
   * can update the user-friendly name after you define it.
   */
  displayName?: string;
  /** A short text decription of the command. */
  description?: string;
  payload?: CommandPayload;
  /**
   * The payload template for the dynamic command. This parameter is required for dynamic commands
   * where the command execution placeholders are supplied either from mandatoryParameters or when
   * StartCommandExecution is invoked.
   */
  payloadTemplate?: string;
  preprocessor?: CommandPreprocessor;
  /**
   * A list of parameters that are used by StartCommandExecution API for execution payload
   * generation.
   */
  mandatoryParameters?: CommandParameter[];
  /**
   * The IAM role that you must provide when using the AWS-IoT-FleetWise namespace. The role grants
   * IoT Device Management the permission to access IoT FleetWise resources for generating the
   * payload for the command. This field is not supported when you use the AWS-IoT namespace.
   */
  roleArn?: string;
  /** Name-value pairs that are used as metadata to manage a command. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commandsRequestSchema: Schema<CommandsRequest> = s.object<CommandsRequest>(
  {
    namespace: s.optional(s.lazy(() => namespaceCommandsRequestSchema)),
    displayName: s.optional(s.string()),
    description: s.optional(s.string()),
    payload: s.optional(s.lazy(() => commandPayloadSchema)),
    payloadTemplate: s.optional(s.string()),
    preprocessor: s.optional(s.lazy(() => commandPreprocessorSchema)),
    mandatoryParameters: s.optional(s.array(s.lazy(() => commandParameterSchema))),
    roleArn: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
