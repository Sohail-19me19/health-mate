import { z } from "zod";

export const healthReportSchema = z.object({
  bloodPressureSystolic: z.number().min(50).max(250),
  bloodPressureDiastolic: z.number().min(30).max(150),
  sugarLevel: z.number().min(40).max(500),
  weight: z.number().min(1).max(500),
  age: z.number().min(1).max(120),
  reportImage: z
    .any()
    .transform((input) => {
      if (input instanceof File) return input as File;
      if (typeof (input as any)?.item === "function")
        return ((input as FileList)?.item(0) as File) ?? null;
      if (Array.isArray(input) && input.length > 0)
        return (input[0] as File) ?? null;
      return null;
    })
    .refine((file) => file instanceof File, {
      message: "Report image is required",
    }),
});

export type HealthReportInput = z.infer<typeof healthReportSchema>;
