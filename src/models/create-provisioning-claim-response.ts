import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyPairSchema, type KeyPair } from "./key-pair.js";

export type CreateProvisioningClaimResponse = {
  /** The ID of the certificate. */
  certificateId?: string;
  /** The provisioning claim certificate. */
  certificatePem?: string;
  keyPair?: KeyPair;
  /** The provisioning claim expiration time. */
  expiration?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProvisioningClaimResponseSchema: Schema<CreateProvisioningClaimResponse> =
  s.object<CreateProvisioningClaimResponse>(
    {
      certificateId: s.optional(s.string()),
      certificatePem: s.optional(s.string()),
      keyPair: s.optional(s.lazy(() => keyPairSchema)),
      expiration: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
