import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplaceDefaultPolicyVersionParams = {
  /**
   * The name of the template to be applied. The only supported value is BLANK_POLICY.
   *
   * @default "BLANK_POLICY"
   */
  templateName?: "BLANK_POLICY";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceDefaultPolicyVersionParamsSchema: Schema<ReplaceDefaultPolicyVersionParams> =
  s.object<ReplaceDefaultPolicyVersionParams>(
    {
      templateName: s.defaulted(s.literal("BLANK_POLICY"), "BLANK_POLICY"),
    },
    { additionalProperties: s.json() },
  );
