import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { behaviorSchema, type Behavior } from "./behavior.js";
import { metricValueSchema, type MetricValue } from "./metric-value.js";
import { verificationStateSchema, type VerificationState } from "./verification-state.js";
import {
  violationEventAdditionalInfoSchema,
  type ViolationEventAdditionalInfo,
} from "./violation-event-additional-info.js";
import { violationEventTypeSchema, type ViolationEventType } from "./violation-event-type.js";

export type ViolationEvent = {
  /** The ID of the violation event. */
  violationId?: string;
  /** The name of the thing responsible for the violation event. */
  thingName?: string;
  /** The name of the security profile whose behavior was violated. */
  securityProfileName?: string;
  behavior?: Behavior;
  metricValue?: MetricValue;
  violationEventAdditionalInfo?: ViolationEventAdditionalInfo;
  /** The type of violation event. */
  violationEventType?: ViolationEventType;
  /** The verification state of the violation (detect alarm). */
  verificationState?: VerificationState;
  /** The description of the verification state of the violation. */
  verificationStateDescription?: string;
  /** The time the violation event occurred. */
  violationEventTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const violationEventSchema: Schema<ViolationEvent> = s.object<ViolationEvent>(
  {
    violationId: s.optional(s.string()),
    thingName: s.optional(s.string()),
    securityProfileName: s.optional(s.string()),
    behavior: s.optional(s.lazy(() => behaviorSchema)),
    metricValue: s.optional(s.lazy(() => metricValueSchema)),
    violationEventAdditionalInfo: s.optional(s.lazy(() => violationEventAdditionalInfoSchema)),
    violationEventType: s.optional(s.lazy(() => violationEventTypeSchema)),
    verificationState: s.optional(s.lazy(() => verificationStateSchema)),
    verificationStateDescription: s.optional(s.string()),
    violationEventTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
