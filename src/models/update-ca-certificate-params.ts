import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCaCertificateParams = {
  /**
   * The action that you want to apply to the CA certificate. The only supported value is
   * DEACTIVATE.
   *
   * @default "DEACTIVATE"
   */
  action?: "DEACTIVATE";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCaCertificateParamsSchema: Schema<UpdateCaCertificateParams> =
  s.object<UpdateCaCertificateParams>(
    {
      action: s.defaulted(s.literal("DEACTIVATE"), "DEACTIVATE"),
    },
    { additionalProperties: s.json() },
  );
