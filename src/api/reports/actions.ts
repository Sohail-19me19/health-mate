"use server";

import { CLOUD_NAME, UPLOAD_PRESET_PROFILE } from "@/config";
import { db } from "@/db";
import { withAuth, generateHealthReview } from "@/helpers";
import { HealthReportInput } from "./dto";
import { HealthReport, User } from "@prisma/client";

export const createHealthReportAction = async (data: HealthReportInput) =>
  withAuth<HealthReportInput, Promise<HealthReport>>(
    data,
    async (args, user) => {
      // upload image to cloudinary
      const formData = new FormData();
      formData.append("file", args.reportImage!);
      formData.append("upload_preset", UPLOAD_PRESET_PROFILE as string);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!uploadRes.ok) {
        throw new Error("Image upload failed!");
      }

      const res = await uploadRes.json();

      // Create report first
      const report = await db.healthReport.create({
        data: {
          userId: user.id,
          bloodPressureSystolic: args.bloodPressureSystolic,
          bloodPressureDiastolic: args.bloodPressureDiastolic,
          sugarLevel: args.sugarLevel,
          weight: args.weight,
          age: args.age,
          reportImageUrl: res.secure_url,
          aiReview: "Generating AI review...",
        },
      });

      // Generate AI review asynchronously
      try {
        const aiReview = await generateHealthReview({
          bloodPressureSystolic: args.bloodPressureSystolic,
          bloodPressureDiastolic: args.bloodPressureDiastolic,
          sugarLevel: args.sugarLevel,
          weight: args.weight,
          age: args.age,
          reportImageUrl: res.secure_url, // Pass the uploaded image URL
        });

        // Update report with AI review
        await db.healthReport.update({
          where: { id: report.id },
          data: { aiReview },
        });

        return {
          ...report,
          aiReview,
        };
      } catch (error: any) {
        // If AI generation fails, update with error message but don't fail the entire operation
        const errorMessage = `Failed to generate AI review: ${error.message}`;
        await db.healthReport.update({
          where: { id: report.id },
          data: { aiReview: errorMessage },
        });

        return {
          ...report,
          aiReview: errorMessage,
        };
      }
    }
  );
