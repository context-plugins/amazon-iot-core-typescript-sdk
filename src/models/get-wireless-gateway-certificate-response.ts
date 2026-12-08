import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetWirelessGatewayCertificateResponse = {
  /** The ID of the certificate associated with the wireless gateway. */
  iotCertificateId?: string;
  /**
   * The ID of the certificate that is associated with the wireless gateway and used for the
   * LoRaWANNetworkServer endpoint.
   */
  loRaWanNetworkServerCertificateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWirelessGatewayCertificateResponseSchema: Schema<GetWirelessGatewayCertificateResponse> =
  s.object<GetWirelessGatewayCertificateResponse>(
    {
      iotCertificateId: s.optional(s.string()),
      loRaWanNetworkServerCertificateId: s.optional(s.string()),
      _keysMap: {
        iotCertificateId: "IotCertificateId",
        loRaWanNetworkServerCertificateId: "LoRaWANNetworkServerCertificateId",
      },
    },
    { additionalProperties: s.json() },
  );
