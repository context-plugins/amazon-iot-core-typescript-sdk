import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mitigationActionParamsSchema, type MitigationActionParams } from "./mitigation-action-params.js";

export type MitigationactionsActionsRequestUpdateMitigationAction = {
  /** The ARN of the IAM role that is used to apply the mitigation action. */
  roleArn?: string;
  actionParams?: MitigationActionParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mitigationactionsActionsRequestUpdateMitigationActionSchema: Schema<MitigationactionsActionsRequestUpdateMitigationAction> =
  s.object<MitigationactionsActionsRequestUpdateMitigationAction>(
    {
      roleArn: s.optional(s.string()),
      actionParams: s.optional(s.lazy(() => mitigationActionParamsSchema)),
    },
    { additionalProperties: s.json() },
  );
