import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StepFunctionsAction = {
  /**
   * (Optional) A name will be given to the state machine execution consisting of this prefix
   * followed by a UUID. Step Functions automatically creates a unique name for each state machine
   * execution if one is not provided.
   */
  executionNamePrefix?: string;
  /** The name of the Step Functions state machine whose execution will be started. */
  stateMachineName: string;
  /**
   * The ARN of the role that grants IoT permission to start execution of a state machine
   * ("Action":"states:StartExecution").
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepFunctionsActionSchema: Schema<StepFunctionsAction> = s.object<StepFunctionsAction>(
  {
    executionNamePrefix: s.optional(s.string()),
    stateMachineName: s.string(),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
