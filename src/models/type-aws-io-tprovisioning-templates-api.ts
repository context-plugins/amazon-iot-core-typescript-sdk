import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type you define in a provisioning template. You can create a template with only one type. You
 * can't change the template type after its creation. The default value is FLEET_PROVISIONING. For
 * more information about provisioning template, see: Provisioning template.
 */
export const TypeAwsIoTProvisioningTemplatesApi = {
  FleetProvisioning: "FLEET_PROVISIONING",
  Jitp: "JITP",
} as const;
export type TypeAwsIoTProvisioningTemplatesApi =
  | (typeof TypeAwsIoTProvisioningTemplatesApi)[keyof typeof TypeAwsIoTProvisioningTemplatesApi]
  | (string & {});

export const typeAwsIoTProvisioningTemplatesApiSchema: EnumSchema<TypeAwsIoTProvisioningTemplatesApi> =
  s.enumOf<TypeAwsIoTProvisioningTemplatesApi>(TypeAwsIoTProvisioningTemplatesApi);
