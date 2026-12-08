import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the dimension. */
export const NameAwsIoTOperationsApi = {
  DeviceId: "DeviceId",
  GatewayId: "GatewayId",
} as const;
export type NameAwsIoTOperationsApi =
  | (typeof NameAwsIoTOperationsApi)[keyof typeof NameAwsIoTOperationsApi]
  | (string & {});

export const nameAwsIoTOperationsApiSchema: EnumSchema<NameAwsIoTOperationsApi> =
  s.enumOf<NameAwsIoTOperationsApi>(NameAwsIoTOperationsApi);
