import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceUnderTestSchema, type DeviceUnderTest } from "./device-under-test.js";
import {
  protocolAwsIoTSuitedefinitionsApiSchema,
  type ProtocolAwsIoTSuitedefinitionsApi,
} from "./protocol-aws-io-tsuitedefinitions-api.js";

export type SuiteDefinitionConfiguration = {
  /** Gets the suite definition name. This is a required parameter. */
  suiteDefinitionName: string;
  /** Gets the devices configured. */
  devices?: DeviceUnderTest[];
  /** Gets the tests intended for qualification in a suite. */
  intendedForQualification?: boolean;
  /** Verifies if the test suite is a long duration test. */
  isLongDurationTest?: boolean;
  /**
   * Gets the test suite root group. This is a required parameter. For updating or creating the
   * latest qualification suite, if intendedForQualification is set to true, rootGroup can be an
   * empty string. If intendedForQualification is false, rootGroup cannot be an empty string. If
   * rootGroup is empty, and intendedForQualification is set to true, all the qualification tests
   * are included, and the configuration is default. For a qualification suite, the minimum length
   * is 0, and the maximum is 2048. For a non-qualification suite, the minimum length is 1, and the
   * maximum is 2048.
   */
  rootGroup: string;
  /** Gets the device permission ARN. This is a required parameter. */
  devicePermissionRoleArn: string;
  /** Sets the MQTT protocol that is configured in the suite definition. */
  protocol?: ProtocolAwsIoTSuitedefinitionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suiteDefinitionConfigurationSchema: Schema<SuiteDefinitionConfiguration> =
  s.object<SuiteDefinitionConfiguration>(
    {
      suiteDefinitionName: s.string(),
      devices: s.optional(s.array(s.lazy(() => deviceUnderTestSchema))),
      intendedForQualification: s.optional(s.boolean()),
      isLongDurationTest: s.optional(s.boolean()),
      rootGroup: s.string(),
      devicePermissionRoleArn: s.string(),
      protocol: s.optional(s.lazy(() => protocolAwsIoTSuitedefinitionsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
