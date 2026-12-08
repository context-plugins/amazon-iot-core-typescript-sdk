import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commandParameterSchema, type CommandParameter } from "./command-parameter.js";
import { commandPayloadSchema, type CommandPayload } from "./command-payload.js";
import { commandPreprocessorSchema, type CommandPreprocessor } from "./command-preprocessor.js";
import { namespaceSchema, type Namespace } from "./namespace.js";

export type GetCommandResponse = {
  /** The unique identifier of the command. */
  commandId?: string;
  /** The Amazon Resource Number (ARN) of the command. For example, arn:aws:iot:::command/ */
  commandArn?: string;
  /** The namespace of the command. */
  namespace?: Namespace;
  /** The user-friendly name in the console for the command. */
  displayName?: string;
  /** A short text description of the command. */
  description?: string;
  /** A list of parameters for the command created. */
  mandatoryParameters?: CommandParameter[];
  payload?: CommandPayload;
  /** The payload template for the dynamic command. */
  payloadTemplate?: string;
  preprocessor?: CommandPreprocessor;
  /**
   * The IAM role that you provided when creating the command with AWS-IoT-FleetWise as the
   * namespace.
   */
  roleArn?: string;
  /** The timestamp, when the command was created. */
  createdAt?: Date;
  /** The timestamp, when the command was last updated. */
  lastUpdatedAt?: Date;
  /** Indicates whether the command has been deprecated. */
  deprecated?: boolean;
  /** Indicates whether the command is being deleted. */
  pendingDeletion?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommandResponseSchema: Schema<GetCommandResponse> = s.object<GetCommandResponse>(
  {
    commandId: s.optional(s.string()),
    commandArn: s.optional(s.string()),
    namespace: s.optional(s.lazy(() => namespaceSchema)),
    displayName: s.optional(s.string()),
    description: s.optional(s.string()),
    mandatoryParameters: s.optional(s.array(s.lazy(() => commandParameterSchema))),
    payload: s.optional(s.lazy(() => commandPayloadSchema)),
    payloadTemplate: s.optional(s.string()),
    preprocessor: s.optional(s.lazy(() => commandPreprocessorSchema)),
    roleArn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    deprecated: s.optional(s.boolean()),
    pendingDeletion: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
