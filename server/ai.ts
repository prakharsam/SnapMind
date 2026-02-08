import { invokeLLM } from "./_core/llm";
import * as db from "./db";

interface SummaryResult {
  summary: string;
  actionItems: string[];
}

/**
 * Generate AI-powered daily summary for a category
 */
export async function generateDailySummary(
  userId: number,
  date: string,
  category: string
): Promise<SummaryResult> {
  try {
    // Get all screenshots for this user and category from today
    const screenshots = await db.getScreenshotsByCategory(userId, category);
    
    // Filter by date
    const todayScreenshots = screenshots.filter((s) => {
      const screenshotDate = new Date(s.createdAt).toISOString().split("T")[0];
      return screenshotDate === date;
    });

    if (todayScreenshots.length === 0) {
      return {
        summary: "No screenshots captured today for this category.",
        actionItems: [],
      };
    }

    // Build context from screenshots
    const screenshotContext = todayScreenshots
      .map((s, i) => `Screenshot ${i + 1}: ${s.extractedText || "Image content"}`)
      .join("\n");

    // Call LLM to generate summary
    const systemPrompt = `You are an AI assistant that helps users synthesize daily insights from screenshots. Your task is to analyze the provided screenshot content, generate a concise actionable summary (2-3 sentences), and extract 3-5 specific action items. Format your response as JSON with "summary" and "actionItems" fields.`;
    
    const userPrompt = `Please analyze these ${category} screenshots from today and provide insights:\n\n${screenshotContext}`;
    
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      response_format: { type: "json_object" },
    });

    // Parse the LLM response
    const content = response.choices[0].message.content;
    const contentStr = typeof content === "string" ? content : JSON.stringify(content);
    const parsed = JSON.parse(contentStr);

    return {
      summary: parsed.summary || "Summary generation failed",
      actionItems: Array.isArray(parsed.actionItems) ? parsed.actionItems : [],
    };
  } catch (error) {
    console.error("Failed to generate summary:", error);
    return {
      summary: "Unable to generate summary at this time.",
      actionItems: [],
    };
  }
}

/**
 * Generate summaries for all categories for a given date
 */
export async function generateDailySummariesForAllCategories(
  userId: number,
  date: string
): Promise<void> {
  const categories = ["Fitness", "Dating", "Personal Growth", "Career", "Travel"];

  for (const category of categories) {
    try {
      const result = await generateDailySummary(userId, date, category);
      await db.upsertDailySummary({
        userId,
        date,
        category: category as any,
        summary: result.summary,
        actionItems: JSON.stringify(result.actionItems),
      });
    } catch (error) {
      console.error(`Failed to generate summary for ${category}:`, error);
    }
  }
}
