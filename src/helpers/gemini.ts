import { GEMINI_API_KEY } from "@/config";

interface HealthReportData {
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  sugarLevel: number;
  weight: number;
  age: number;
  reportImageUrl: string;
}

/**
 * Converts an image URL to base64 format for Gemini API
 */
async function imageUrlToBase64(imageUrl: string): Promise<{
  mimeType: string;
  data: string;
}> {
  try {
    const imageResponse = await fetch(imageUrl);
    if (!imageResponse.ok) {
      throw new Error(`Failed to fetch image: ${imageResponse.statusText}`);
    }

    const arrayBuffer = await imageResponse.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString("base64");

    // Determine MIME type from response headers or URL
    const contentType =
      imageResponse.headers.get("content-type") ||
      (imageUrl.match(/\.(jpg|jpeg|png|gif|webp)$/i)
        ? `image/${imageUrl.split(".").pop()?.toLowerCase()}`
        : "image/jpeg");

    return {
      mimeType: contentType || "image/jpeg",
      data: base64,
    };
  } catch (error: any) {
    throw new Error(`Failed to process image: ${error.message}`);
  }
}

export async function generateHealthReview(
  reportData: HealthReportData
): Promise<string> {
  if (!GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  // Convert image to base64
  let imageData;
  try {
    imageData = await imageUrlToBase64(reportData.reportImageUrl);
  } catch (error: any) {
    throw new Error(`Image processing failed: ${error.message}`);
  }

  // Create comprehensive prompt from form data
  const prompt = `You are a medical AI assistant. Analyze this health report image and the provided patient vitals to provide a comprehensive medical review.

PATIENT VITALS:
- Age: ${reportData.age} years
- Blood Pressure: ${reportData.bloodPressureSystolic}/${reportData.bloodPressureDiastolic} mmHg
- Blood Sugar Level: ${reportData.sugarLevel} mg/dL
- Weight: ${reportData.weight} kg

INSTRUCTIONS:
1. Examine the uploaded health report image carefully - identify all test results, values, and medical findings visible in the report
2. Cross-reference the image findings with the provided patient vitals (blood pressure, sugar level, weight, age)
3. Assess each vital sign and test result in relation to the patient's age and normal ranges
4. Identify any potential health concerns, abnormal values, or red flags
5. Provide specific, actionable recommendations for maintaining or improving health
6. Use clear, professional medical language that's also understandable to patients
7. Be encouraging and constructive in your tone
8. If you see any critical or urgent findings in the report image, highlight them prominently

Please provide a detailed, comprehensive health review that combines insights from both the report image and the patient vitals:`;

  try {
    // Use v1 API with gemini-1.5-flash (supports vision) or gemini-1.5-pro (more capable)
    const model = "gemini-2.5-flash"; // Can be changed to "gemini-1.5-pro" for better quality
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  inlineData: {
                    mimeType: imageData.mimeType,
                    data: imageData.data,
                  },
                },
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        `Gemini API error: ${errorData.error?.message || response.statusText}`
      );
    }

    const data = await response.json();

    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      return data.candidates[0].content.parts[0].text;
    }

    throw new Error("Invalid response format from Gemini API");
  } catch (error: any) {
    console.error("Error generating health review:", error);
    throw new Error(
      `Failed to generate AI review: ${error.message || "Unknown error"}`
    );
  }
}
