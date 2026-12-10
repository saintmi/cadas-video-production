import { z } from "zod";

const envSchema = z.object({
  CANVA_ACCESS_TOKEN: z.string().optional(),
  CADAS_AUDIO_BASE_URL: z.string().url().optional().or(z.literal("")),
  CADAS_AUDIO_TOKEN: z.string().optional(),
  DATABASE_URL: z.string().optional(),
  OBJECT_STORAGE_ENDPOINT: z.string().url().optional().or(z.literal("")),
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
