import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcDestinationConfiguration = {
  /** The subnet IDs of the VPC destination. */
  subnetIds: string[];
  /** The security groups of the VPC destination. */
  securityGroups?: string[];
  /** The ID of the VPC. */
  vpcId: string;
  /**
   * The ARN of a role that has permission to create and attach to elastic network interfaces
   * (ENIs).
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcDestinationConfigurationSchema: Schema<VpcDestinationConfiguration> =
  s.object<VpcDestinationConfiguration>(
    {
      subnetIds: s.array(s.string()),
      securityGroups: s.optional(s.array(s.string())),
      vpcId: s.string(),
      roleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
