import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { otaUpdateInfoSchema, type OtaUpdateInfo } from "./ota-update-info.js";

export type GetOtaUpdateResponse = {
  otaUpdateInfo?: OtaUpdateInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOtaUpdateResponseSchema: Schema<GetOtaUpdateResponse> = s.object<GetOtaUpdateResponse>(
  {
    otaUpdateInfo: s.optional(s.lazy(() => otaUpdateInfoSchema)),
  },
  { additionalProperties: s.json() },
);
