import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mitigationActionParamsSchema, type MitigationActionParams } from "./mitigation-action-params.js";

export type MitigationAction = {
  /** A user-friendly name for the mitigation action. */
  name?: string;
  /** A unique identifier for the mitigation action. */
  id?: string;
  /** The IAM role ARN used to apply this mitigation action. */
  roleArn?: string;
  actionParams?: MitigationActionParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mitigationActionSchema: Schema<MitigationAction> = s.object<MitigationAction>(
  {
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    actionParams: s.optional(s.lazy(() => mitigationActionParamsSchema)),
  },
  { additionalProperties: s.json() },
);
