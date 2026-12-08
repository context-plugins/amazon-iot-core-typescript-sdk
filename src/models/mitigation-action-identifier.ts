import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MitigationActionIdentifier = {
  /** The friendly name of the mitigation action. */
  actionName?: string;
  /** The IAM role ARN used to apply this mitigation action. */
  actionArn?: string;
  /** The date when this mitigation action was created. */
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mitigationActionIdentifierSchema: Schema<MitigationActionIdentifier> =
  s.object<MitigationActionIdentifier>(
    {
      actionName: s.optional(s.string()),
      actionArn: s.optional(s.string()),
      creationDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
