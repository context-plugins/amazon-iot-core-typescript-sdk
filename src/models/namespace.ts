import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The namespace of the command. */
export const Namespace = {
  AwsIoT: "AWS-IoT",
  AwsIoTFleetWise: "AWS-IoT-FleetWise",
} as const;
export type Namespace = (typeof Namespace)[keyof typeof Namespace] | (string & {});

export const namespaceSchema: EnumSchema<Namespace> = s.enumOf<Namespace>(Namespace);
