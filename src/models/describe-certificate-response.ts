import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateDescriptionSchema, type CertificateDescription } from "./certificate-description.js";

export type DescribeCertificateResponse = {
  certificateDescription?: CertificateDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCertificateResponseSchema: Schema<DescribeCertificateResponse> =
  s.object<DescribeCertificateResponse>(
    {
      certificateDescription: s.optional(s.lazy(() => certificateDescriptionSchema)),
    },
    { additionalProperties: s.json() },
  );
