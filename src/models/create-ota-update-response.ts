import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { otaUpdateStatusSchema, type OtaUpdateStatus } from "./ota-update-status.js";

export type CreateOtaUpdateResponse = {
  /** The OTA update ID. */
  otaUpdateId?: string;
  /** The IoT job ID associated with the OTA update. */
  awsIotJobId?: string;
  /** The OTA update ARN. */
  otaUpdateArn?: string;
  /** The IoT job ARN associated with the OTA update. */
  awsIotJobArn?: string;
  /** The OTA update status. */
  otaUpdateStatus?: OtaUpdateStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createOtaUpdateResponseSchema: Schema<CreateOtaUpdateResponse> =
  s.object<CreateOtaUpdateResponse>(
    {
      otaUpdateId: s.optional(s.string()),
      awsIotJobId: s.optional(s.string()),
      otaUpdateArn: s.optional(s.string()),
      awsIotJobArn: s.optional(s.string()),
      otaUpdateStatus: s.optional(s.lazy(() => otaUpdateStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
