import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedJobTemplateSummary = {
  /** The Amazon Resource Name (ARN) for a managed template. */
  templateArn?: string;
  /** The unique Name for a managed template. */
  templateName?: string;
  /** The description for a managed template. */
  description?: string;
  /** A list of environments that are supported with the managed job template. */
  environments?: string[];
  /** The version for a managed template. */
  templateVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedJobTemplateSummarySchema: Schema<ManagedJobTemplateSummary> =
  s.object<ManagedJobTemplateSummary>(
    {
      templateArn: s.optional(s.string()),
      templateName: s.optional(s.string()),
      description: s.optional(s.string()),
      environments: s.optional(s.array(s.string())),
      templateVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
