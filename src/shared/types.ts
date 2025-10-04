import z from "zod";

export const DownloadRequestSchema = z.object({
  url: z.string().url("يرجى إدخال رابط صحيح"),
});

export type DownloadRequest = z.infer<typeof DownloadRequestSchema>;

export const DownloadResponseSchema = z.object({
  success: z.boolean(),
  downloadUrl: z.string().url().optional(),
  title: z.string().optional(),
  thumbnail: z.string().url().optional(),
  duration: z.number().optional(),
  error: z.string().optional(),
});

export type DownloadResponse = z.infer<typeof DownloadResponseSchema>;
