import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";
import { uploadScreenshotFromBase64 } from "./storage";
import { generateDailySummary, generateDailySummariesForAllCategories } from "./ai";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  screenshots: router({
    list: protectedProcedure.query(({ ctx }) =>
      db.getUserScreenshots(ctx.user.id)
    ),

    byCategory: protectedProcedure
      .input(z.object({ category: z.string() }))
      .query(({ ctx, input }) =>
        db.getScreenshotsByCategory(ctx.user.id, input.category)
      ),

    create: protectedProcedure
      .input(z.object({
        imageBase64: z.string(),
        category: z.enum(["Fitness", "Dating", "Personal Growth", "Career", "Travel"]),
        extractedText: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const { url } = await uploadScreenshotFromBase64(ctx.user.id, input.imageBase64);
        return db.createScreenshot({
          userId: ctx.user.id,
          imageUrl: url,
          category: input.category,
          extractedText: input.extractedText,
        });
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => db.deleteScreenshot(input.id)),
  }),

  summaries: router({
    byDate: protectedProcedure
      .input(z.object({ date: z.string() }))
      .query(({ ctx, input }) =>
        db.getDailySummariesByDate(ctx.user.id, input.date)
      ),

    get: protectedProcedure
      .input(z.object({
        date: z.string(),
        category: z.enum(["Fitness", "Dating", "Personal Growth", "Career", "Travel"]),
      }))
      .query(({ ctx, input }) =>
        db.getDailySummary(ctx.user.id, input.date, input.category)
      ),

    upsert: protectedProcedure
      .input(z.object({
        date: z.string(),
        category: z.enum(["Fitness", "Dating", "Personal Growth", "Career", "Travel"]),
        summary: z.string().optional(),
        actionItems: z.string().optional(),
      }))
      .mutation(({ ctx, input }) =>
        db.upsertDailySummary({
          userId: ctx.user.id,
          date: input.date,
          category: input.category,
          summary: input.summary,
          actionItems: input.actionItems,
        })
      ),

    generate: protectedProcedure
      .input(z.object({
        date: z.string(),
        category: z.enum(["Fitness", "Dating", "Personal Growth", "Career", "Travel"]),
      }))
      .mutation(async ({ ctx, input }) => {
        const result = await generateDailySummary(ctx.user.id, input.date, input.category);
        await db.upsertDailySummary({
          userId: ctx.user.id,
          date: input.date,
          category: input.category,
          summary: result.summary,
          actionItems: JSON.stringify(result.actionItems),
        });
        return result;
      }),

    generateAll: protectedProcedure
      .input(z.object({ date: z.string() }))
      .mutation(async ({ ctx, input }) => {
        await generateDailySummariesForAllCategories(ctx.user.id, input.date);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
