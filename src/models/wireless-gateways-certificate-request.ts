import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WirelessGatewaysCertificateRequest = {
  /** The ID of the certificate to associate with the wireless gateway. */
  iotCertificateId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessGatewaysCertificateRequestSchema: Schema<WirelessGatewaysCertificateRequest> =
  s.object<WirelessGatewaysCertificateRequest>(
    {
      iotCertificateId: s.string(),
      _keysMap: {
        iotCertificateId: "IotCertificateId",
      },
    },
    { additionalProperties: s.json() },
  );
