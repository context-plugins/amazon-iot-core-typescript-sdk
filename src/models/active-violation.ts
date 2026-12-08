import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { behaviorSchema, type Behavior } from "./behavior.js";
import { metricValueSchema, type MetricValue } from "./metric-value.js";
import { verificationStateSchema, type VerificationState } from "./verification-state.js";
import {
  violationEventAdditionalInfoSchema,
  type ViolationEventAdditionalInfo,
} from "./violation-event-additional-info.js";

export type ActiveViolation = {
  /** The ID of the active violation. */
  violationId?: string;
  /** The name of the thing responsible for the active violation. */
  thingName?: string;
  /** The security profile with the behavior is in violation. */
  securityProfileName?: string;
  behavior?: Behavior;
  lastViolationValue?: MetricValue;
  violationEventAdditionalInfo?: ViolationEventAdditionalInfo;
  /** The verification state of the violation (detect alarm). */
  verificationState?: VerificationState;
  /** The description of the verification state of the violation. */
  verificationStateDescription?: string;
  /** The time the most recent violation occurred. */
  lastViolationTime?: Date;
  /** The time the violation started. */
  violationStartTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activeViolationSchema: Schema<ActiveViolation> = s.object<ActiveViolation>(
  {
    violationId: s.optional(s.string()),
    thingName: s.optional(s.string()),
    securityProfileName: s.optional(s.string()),
    behavior: s.optional(s.lazy(() => behaviorSchema)),
    lastViolationValue: s.optional(s.lazy(() => metricValueSchema)),
    violationEventAdditionalInfo: s.optional(s.lazy(() => violationEventAdditionalInfoSchema)),
    verificationState: s.optional(s.lazy(() => verificationStateSchema)),
    verificationStateDescription: s.optional(s.string()),
    lastViolationTime: s.optional(s.dateTime()),
    violationStartTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
