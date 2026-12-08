import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeSchema, type ActionType } from "./action-type.js";
import { mitigationActionParamsSchema, type MitigationActionParams } from "./mitigation-action-params.js";

export type DescribeMitigationActionResponse = {
  /** The friendly name that uniquely identifies the mitigation action. */
  actionName?: string;
  /** The type of mitigation action. */
  actionType?: ActionType;
  /** The ARN that identifies this migration action. */
  actionArn?: string;
  /** A unique identifier for this action. */
  actionId?: string;
  /** The ARN of the IAM role used to apply this action. */
  roleArn?: string;
  actionParams?: MitigationActionParams;
  /**
   * The date and time when the mitigation action was added to your Amazon Web Services accounts.
   */
  creationDate?: Date;
  /** The date and time when the mitigation action was last changed. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMitigationActionResponseSchema: Schema<DescribeMitigationActionResponse> =
  s.object<DescribeMitigationActionResponse>(
    {
      actionName: s.optional(s.string()),
      actionType: s.optional(s.lazy(() => actionTypeSchema)),
      actionArn: s.optional(s.string()),
      actionId: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      actionParams: s.optional(s.lazy(() => mitigationActionParamsSchema)),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
