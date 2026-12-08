import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  caCertificateDescriptionSchema,
  type CaCertificateDescription,
} from "./ca-certificate-description.js";
import { registrationConfigSchema, type RegistrationConfig } from "./registration-config.js";

export type DescribeCaCertificateResponse = {
  certificateDescription?: CaCertificateDescription;
  registrationConfig?: RegistrationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCaCertificateResponseSchema: Schema<DescribeCaCertificateResponse> =
  s.object<DescribeCaCertificateResponse>(
    {
      certificateDescription: s.optional(s.lazy(() => caCertificateDescriptionSchema)),
      registrationConfig: s.optional(s.lazy(() => registrationConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
