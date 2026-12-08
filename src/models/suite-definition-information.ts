import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceUnderTestSchema, type DeviceUnderTest } from "./device-under-test.js";
import {
  protocolSuiteDefinitionInformationSchema,
  type ProtocolSuiteDefinitionInformation,
} from "./protocol-suite-definition-information.js";

export type SuiteDefinitionInformation = {
  /** Suite definition ID of the test suite. */
  suiteDefinitionId?: string;
  /** Suite name of the test suite. */
  suiteDefinitionName?: string;
  /** Specifies the devices that are under test for the test suite. */
  defaultDevices?: DeviceUnderTest[];
  /** Specifies if the test suite is intended for qualification. */
  intendedForQualification?: boolean;
  /** Verifies if the test suite is a long duration test. */
  isLongDurationTest?: boolean;
  /** Gets the MQTT protocol that is configured in the suite definition. */
  protocol?: ProtocolSuiteDefinitionInformation;
  /** Date (in Unix epoch time) when the test suite was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suiteDefinitionInformationSchema: Schema<SuiteDefinitionInformation> =
  s.object<SuiteDefinitionInformation>(
    {
      suiteDefinitionId: s.optional(s.string()),
      suiteDefinitionName: s.optional(s.string()),
      defaultDevices: s.optional(s.array(s.lazy(() => deviceUnderTestSchema))),
      intendedForQualification: s.optional(s.boolean()),
      isLongDurationTest: s.optional(s.boolean()),
      protocol: s.optional(s.lazy(() => protocolSuiteDefinitionInformationSchema)),
      createdAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
