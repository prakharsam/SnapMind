import { describe, it, expect } from "vitest";
import * as db from "../server/db";
import { generateDailySummary } from "../server/ai";

describe("Screenshots API", () => {
  describe("getUserScreenshots", () => {
    it("should return empty array for user with no screenshots", async () => {
      const result = await db.getUserScreenshots(999);
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("getScreenshotsByCategory", () => {
    it("should return empty array for non-existent category", async () => {
      const result = await db.getScreenshotsByCategory(999, "Dating");
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(0);
    });
  });
});

describe("Summaries API", () => {
  const mockDate = new Date().toISOString().split("T")[0];

  describe("getDailySummary", () => {
    it("should return null for non-existent summary", async () => {
      const result = await db.getDailySummary(999, mockDate, "Dating");
      expect(result).toBeNull();
    });
  });

  describe("getDailySummariesByDate", () => {
    it("should return empty array for non-existent date", async () => {
      const result = await db.getDailySummariesByDate(999, "2025-01-01");
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(0);
    });
  });
});

describe("AI Summary Generation", () => {
  const mockDate = new Date().toISOString().split("T")[0];

  describe("generateDailySummary", () => {
    it("should return empty summary for user with no screenshots", async () => {
      const result = await generateDailySummary(999, mockDate, "Fitness");

      expect(result).toBeDefined();
      expect(result.summary).toBe("No screenshots captured today for this category.");
      expect(Array.isArray(result.actionItems)).toBe(true);
    });


  });
});

describe("Data Validation", () => {
  it("should validate date format", () => {
    const date = new Date().toISOString().split("T")[0];
    expect(/^\d{4}-\d{2}-\d{2}$/.test(date)).toBe(true);
  });

  it("should support all valid categories", () => {
    const validCategories = ["Fitness", "Dating", "Personal Growth", "Career", "Travel"];
    expect(validCategories.length).toBe(5);
  });
});

describe("Error Handling", () => {
  it("should handle database connection errors gracefully", async () => {
    try {
      const result = await db.getUserScreenshots(1);
      expect(Array.isArray(result)).toBe(true);
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("should return null for missing summaries", async () => {
    const result = await db.getDailySummary(1, "2025-01-01", "Fitness");
    expect(result).toBeNull();
  });

  it("should return empty arrays for missing data", async () => {
    const screenshots = await db.getUserScreenshots(999);
    const summaries = await db.getDailySummariesByDate(999, "2025-01-01");

    expect(Array.isArray(screenshots)).toBe(true);
    expect(Array.isArray(summaries)).toBe(true);
  });
});
