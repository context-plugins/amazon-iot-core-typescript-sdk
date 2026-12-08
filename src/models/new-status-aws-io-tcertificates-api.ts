import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NewStatusAwsIoTCertificatesApi = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Revoked: "REVOKED",
  PendingTransfer: "PENDING_TRANSFER",
  RegisterInactive: "REGISTER_INACTIVE",
  PendingActivation: "PENDING_ACTIVATION",
} as const;
export type NewStatusAwsIoTCertificatesApi =
  | (typeof NewStatusAwsIoTCertificatesApi)[keyof typeof NewStatusAwsIoTCertificatesApi]
  | (string & {});

export const newStatusAwsIoTCertificatesApiSchema: EnumSchema<NewStatusAwsIoTCertificatesApi> =
  s.enumOf<NewStatusAwsIoTCertificatesApi>(NewStatusAwsIoTCertificatesApi);
