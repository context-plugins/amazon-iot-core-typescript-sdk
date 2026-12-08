import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mitigationActionParamsSchema, type MitigationActionParams } from "./mitigation-action-params.js";
import { tagSchema, type Tag } from "./tag.js";

export type MitigationactionsActionsRequest = {
  /** The ARN of the IAM role that is used to apply the mitigation action. */
  roleArn: string;
  actionParams: MitigationActionParams;
  /** Metadata that can be used to manage the mitigation action. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mitigationactionsActionsRequestSchema: Schema<MitigationactionsActionsRequest> =
  s.object<MitigationactionsActionsRequest>(
    {
      roleArn: s.string(),
      actionParams: mitigationActionParamsSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
