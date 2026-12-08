import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the summary metric query result. */
export const MetricName = {
  DeviceRssi: "DeviceRSSI",
  DeviceSnr: "DeviceSNR",
  DeviceRoamingRssi: "DeviceRoamingRSSI",
  DeviceRoamingSnr: "DeviceRoamingSNR",
  DeviceUplinkCount: "DeviceUplinkCount",
  DeviceDownlinkCount: "DeviceDownlinkCount",
  DeviceUplinkLostCount: "DeviceUplinkLostCount",
  DeviceUplinkLostRate: "DeviceUplinkLostRate",
  DeviceJoinRequestCount: "DeviceJoinRequestCount",
  DeviceJoinAcceptCount: "DeviceJoinAcceptCount",
  DeviceRoamingUplinkCount: "DeviceRoamingUplinkCount",
  DeviceRoamingDownlinkCount: "DeviceRoamingDownlinkCount",
  GatewayUpTime: "GatewayUpTime",
  GatewayDownTime: "GatewayDownTime",
  GatewayRssi: "GatewayRSSI",
  GatewaySnr: "GatewaySNR",
  GatewayUplinkCount: "GatewayUplinkCount",
  GatewayDownlinkCount: "GatewayDownlinkCount",
  GatewayJoinRequestCount: "GatewayJoinRequestCount",
  GatewayJoinAcceptCount: "GatewayJoinAcceptCount",
  AwsAccountUplinkCount: "AwsAccountUplinkCount",
  AwsAccountDownlinkCount: "AwsAccountDownlinkCount",
  AwsAccountUplinkLostCount: "AwsAccountUplinkLostCount",
  AwsAccountUplinkLostRate: "AwsAccountUplinkLostRate",
  AwsAccountJoinRequestCount: "AwsAccountJoinRequestCount",
  AwsAccountJoinAcceptCount: "AwsAccountJoinAcceptCount",
  AwsAccountRoamingUplinkCount: "AwsAccountRoamingUplinkCount",
  AwsAccountRoamingDownlinkCount: "AwsAccountRoamingDownlinkCount",
  AwsAccountDeviceCount: "AwsAccountDeviceCount",
  AwsAccountGatewayCount: "AwsAccountGatewayCount",
  AwsAccountActiveDeviceCount: "AwsAccountActiveDeviceCount",
  AwsAccountActiveGatewayCount: "AwsAccountActiveGatewayCount",
} as const;
export type MetricName = (typeof MetricName)[keyof typeof MetricName] | (string & {});

export const metricNameSchema: EnumSchema<MetricName> = s.enumOf<MetricName>(MetricName);
