import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerCertificateConfig = {
  /**
   * A Boolean value that indicates whether Online Certificate Status Protocol (OCSP) server
   * certificate check is enabled or not. For more information, see Server certificate configuration
   * for OCSP stapling from Amazon Web Services IoT Core Developer Guide.
   */
  enableOcspCheck?: boolean;
  /**
   * The Amazon Resource Name (ARN) for a Lambda function that acts as a Request for Comments (RFC)
   * 6960-compliant Online Certificate Status Protocol (OCSP) responder, supporting basic OCSP
   * responses. The Lambda function accepts a base64-encoding of the OCSP request in the
   * Distinguished Encoding Rules (DER) format. The Lambda function's response is also a
   * base64-encoded OCSP response in the DER format. The response size must not exceed 4 kilobytes
   * (KiB). The Lambda function must be in the same Amazon Web Services account and region as the
   * domain configuration. For more information, see Configuring
   */
  ocspLambdaArn?: string;
  /**
   * The Amazon Resource Name (ARN) for an X.509 certificate stored in Amazon Web Services
   * Certificate Manager (ACM). If provided, Amazon Web Services IoT Core will use this certificate
   * to validate the signature of the received OCSP response. The OCSP responder must sign responses
   * using either this authorized responder certificate or the issuing certificate, depending on
   * whether the ARN is provided or not. The certificate must be in the same Amazon Web Services
   * account and region as the domain configuration.
   */
  ocspAuthorizedResponderArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverCertificateConfigSchema: Schema<ServerCertificateConfig> =
  s.object<ServerCertificateConfig>(
    {
      enableOcspCheck: s.optional(s.boolean()),
      ocspLambdaArn: s.optional(s.string()),
      ocspAuthorizedResponderArn: s.optional(s.string()),
      _keysMap: {
        enableOcspCheck: "enableOCSPCheck",
      },
    },
    { additionalProperties: s.json() },
  );
