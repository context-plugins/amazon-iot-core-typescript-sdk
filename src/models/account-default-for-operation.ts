import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AccountDefaultForOperation = {
  CreateCertificateFromCsr: "CreateCertificateFromCsr",
} as const;
export type AccountDefaultForOperation =
  | (typeof AccountDefaultForOperation)[keyof typeof AccountDefaultForOperation]
  | (string & {});

export const accountDefaultForOperationSchema: EnumSchema<AccountDefaultForOperation> =
  s.enumOf<AccountDefaultForOperation>(AccountDefaultForOperation);
