import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsIoTTagsApi = {
  IoTSecuredTunnelingListTagsForResource: "IoTSecuredTunneling.ListTagsForResource",
} as const;
export type XAmzTargetAwsIoTTagsApi =
  | (typeof XAmzTargetAwsIoTTagsApi)[keyof typeof XAmzTargetAwsIoTTagsApi]
  | (string & {});

export const xAmzTargetAwsIoTTagsApiSchema: EnumSchema<XAmzTargetAwsIoTTagsApi> =
  s.enumOf<XAmzTargetAwsIoTTagsApi>(XAmzTargetAwsIoTTagsApi);
