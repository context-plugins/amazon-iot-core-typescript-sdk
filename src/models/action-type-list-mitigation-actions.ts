import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ActionTypeListMitigationActions = {
  UpdateDeviceCertificate: "UPDATE_DEVICE_CERTIFICATE",
  UpdateCaCertificate: "UPDATE_CA_CERTIFICATE",
  AddThingsToThingGroup: "ADD_THINGS_TO_THING_GROUP",
  ReplaceDefaultPolicyVersion: "REPLACE_DEFAULT_POLICY_VERSION",
  EnableIotLogging: "ENABLE_IOT_LOGGING",
  PublishFindingToSns: "PUBLISH_FINDING_TO_SNS",
} as const;
export type ActionTypeListMitigationActions =
  | (typeof ActionTypeListMitigationActions)[keyof typeof ActionTypeListMitigationActions]
  | (string & {});

export const actionTypeListMitigationActionsSchema: EnumSchema<ActionTypeListMitigationActions> =
  s.enumOf<ActionTypeListMitigationActions>(ActionTypeListMitigationActions);
