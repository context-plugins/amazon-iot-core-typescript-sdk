import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { behaviorSchema, type Behavior } from "./behavior.js";

export type SecurityProfileBehaviorsValidateRequest = {
  /** Specifies the behaviors that, when violated by a device (thing), cause an alert. */
  behaviors: Behavior[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfileBehaviorsValidateRequestSchema: Schema<SecurityProfileBehaviorsValidateRequest> =
  s.object<SecurityProfileBehaviorsValidateRequest>(
    {
      behaviors: s.array(s.lazy(() => behaviorSchema)),
    },
    { additionalProperties: s.json() },
  );
