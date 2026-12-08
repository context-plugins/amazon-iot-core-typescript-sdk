import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addThingsToThingGroupParamsSchema,
  type AddThingsToThingGroupParams,
} from "./add-things-to-thing-group-params.js";
import { enableIoTLoggingParamsSchema, type EnableIoTLoggingParams } from "./enable-io-tlogging-params.js";
import {
  publishFindingToSnsParamsSchema,
  type PublishFindingToSnsParams,
} from "./publish-finding-to-sns-params.js";
import {
  replaceDefaultPolicyVersionParamsSchema,
  type ReplaceDefaultPolicyVersionParams,
} from "./replace-default-policy-version-params.js";
import {
  updateCaCertificateParamsSchema,
  type UpdateCaCertificateParams,
} from "./update-ca-certificate-params.js";
import {
  updateDeviceCertificateParamsSchema,
  type UpdateDeviceCertificateParams,
} from "./update-device-certificate-params.js";

export type MitigationActionParams = {
  updateDeviceCertificateParams?: UpdateDeviceCertificateParams;
  updateCaCertificateParams?: UpdateCaCertificateParams;
  addThingsToThingGroupParams?: AddThingsToThingGroupParams;
  replaceDefaultPolicyVersionParams?: ReplaceDefaultPolicyVersionParams;
  enableIoTLoggingParams?: EnableIoTLoggingParams;
  publishFindingToSnsParams?: PublishFindingToSnsParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mitigationActionParamsSchema: Schema<MitigationActionParams> = s.object<MitigationActionParams>(
  {
    updateDeviceCertificateParams: s.optional(s.lazy(() => updateDeviceCertificateParamsSchema)),
    updateCaCertificateParams: s.optional(s.lazy(() => updateCaCertificateParamsSchema)),
    addThingsToThingGroupParams: s.optional(s.lazy(() => addThingsToThingGroupParamsSchema)),
    replaceDefaultPolicyVersionParams: s.optional(s.lazy(() => replaceDefaultPolicyVersionParamsSchema)),
    enableIoTLoggingParams: s.optional(s.lazy(() => enableIoTLoggingParamsSchema)),
    publishFindingToSnsParams: s.optional(s.lazy(() => publishFindingToSnsParamsSchema)),
    _keysMap: {
      updateCaCertificateParams: "updateCACertificateParams",
    },
  },
  { additionalProperties: s.json() },
);
