import { z } from "zod";

const envSchema = z.object({
  CANVA_ACCESS_TOKEN: z.string().optional(),
  CADAS_AUDIO_BASE_URL: z.string().url().optional().or(z.literal("")),
  CADAS_AUDIO_TOKEN: z.string().optional(),
  DATABASE_URL: z.string().optional(),
  OIDC_ISSUER: z.string().url().optional(),
  OIDC_AUDIENCE: z.string().optional(),
  OIDC_JWKS_URL: z.string().url().optional(),
  API_CONTEXT_SECRET: z.string().regex(/^(?:[a-f0-9]{2}){32,}$/i).optional(),
  OBJECT_STORAGE_ENDPOINT: z.string().url().optional().or(z.literal("")),
  OBJECT_STORAGE_URL_STYLE: z.enum(["path", "virtual-host"]).optional(),
  OBJECT_STORAGE_ACCESS_KEY: z.string().optional(),
  OBJECT_STORAGE_SECRET_KEY: z.string().optional()
});

export function readServerEnv(source: Record<string, string | undefined>) {
  const parsed = envSchema.safeParse(source);
  if (!parsed.success) {
    return {
      valid: false as const,
      errors: parsed.error.issues.map((issue) => ({
        key: issue.path.join("."),
        message: issue.message
      }))
    };
  }

  const value = parsed.data;
  return {
    valid: true as const,
    integrations: {
      canva: Boolean(value.CANVA_ACCESS_TOKEN),
      cadasAudio: Boolean(value.CADAS_AUDIO_BASE_URL && value.CADAS_AUDIO_TOKEN),
      database: Boolean(value.DATABASE_URL),
      objectStorage: Boolean(value.OBJECT_STORAGE_ENDPOINT && value.OBJECT_STORAGE_ACCESS_KEY && value.OBJECT_STORAGE_SECRET_KEY)
    }
  };
}
