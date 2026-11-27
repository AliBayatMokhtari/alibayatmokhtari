import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  PUBLIC_CONTACT_MODE: {
    public: true,
    description:
      "Use mailto fallback for static hosting or the API when running with a server",
    schema: (value) => value ?? "api",
  },
  SMTP_HOST: {
    description: "SMTP hostname used to deliver contact requests",
    schema: (value) => value ?? "",
  },
  SMTP_PORT: {
    description: "SMTP port, usually 587 or 465",
    schema: (value) => value ?? "587",
  },
  SMTP_USER: {
    description: "SMTP authentication username",
    schema: (value) => value ?? "",
  },
  SMTP_PASS: {
    description: "SMTP authentication password",
    schema: (value) => value ?? "",
  },
  SMTP_FROM: {
    description: "Verified sender address used by SMTP",
    schema: (value) => value ?? "",
  },
});
