import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FuotaDeviceStatus = {
  Initial: "Initial",
  PackageNotSupported: "Package_Not_Supported",
  FragAlgoUnsupported: "FragAlgo_unsupported",
  NotEnoughMemory: "Not_enough_memory",
  FragIndexUnsupported: "FragIndex_unsupported",
  WrongDescriptor: "Wrong_descriptor",
  SessionCntReplay: "SessionCnt_replay",
  MissingFrag: "MissingFrag",
  MemoryError: "MemoryError",
  MicError: "MICError",
  Successful: "Successful",
  DeviceExistInConflictFuotaTask: "Device_exist_in_conflict_fuota_task",
} as const;
export type FuotaDeviceStatus = (typeof FuotaDeviceStatus)[keyof typeof FuotaDeviceStatus] | (string & {});

export const fuotaDeviceStatusSchema: EnumSchema<FuotaDeviceStatus> =
  s.enumOf<FuotaDeviceStatus>(FuotaDeviceStatus);
