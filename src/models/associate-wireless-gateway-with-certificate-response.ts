import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateWirelessGatewayWithCertificateResponse = {
  /** The ID of the certificate associated with the wireless gateway. */
  iotCertificateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateWirelessGatewayWithCertificateResponseSchema: Schema<AssociateWirelessGatewayWithCertificateResponse> =
  s.object<AssociateWirelessGatewayWithCertificateResponse>(
    {
      iotCertificateId: s.optional(s.string()),
      _keysMap: {
        iotCertificateId: "IotCertificateId",
      },
    },
    { additionalProperties: s.json() },
  );
