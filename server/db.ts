import { eq, and, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, screenshots, dailySummaries, InsertScreenshot, InsertDailySummary } from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Screenshot functions
export async function getUserScreenshots(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db
    .select()
    .from(screenshots)
    .where(eq(screenshots.userId, userId))
    .orderBy(desc(screenshots.createdAt));
}

export async function getScreenshotsByCategory(userId: number, category: string) {
  const db = await getDb();
  if (!db) return [];
  
  return db
    .select()
    .from(screenshots)
    .where(and(eq(screenshots.userId, userId), eq(screenshots.category, category as any)))
    .orderBy(desc(screenshots.createdAt));
}

export async function createScreenshot(data: InsertScreenshot) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(screenshots).values(data);
  return (result as any).insertId;
}

export async function deleteScreenshot(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(screenshots).where(eq(screenshots.id, id));
}

// Daily summary functions
export async function getDailySummary(userId: number, date: string, category: string) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db
    .select()
    .from(dailySummaries)
    .where(and(
      eq(dailySummaries.userId, userId),
      eq(dailySummaries.date, date),
      eq(dailySummaries.category, category as any)
    ))
    .limit(1);
  
  return result[0] || null;
}

export async function getDailySummariesByDate(userId: number, date: string) {
  const db = await getDb();
  if (!db) return [];
  
  return db
    .select()
    .from(dailySummaries)
    .where(and(eq(dailySummaries.userId, userId), eq(dailySummaries.date, date)))
    .orderBy(dailySummaries.category);
}

export async function upsertDailySummary(data: InsertDailySummary) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const existing = await getDailySummary(data.userId!, data.date!, data.category!);
  
  if (existing) {
    await db
      .update(dailySummaries)
      .set(data)
      .where(
        and(
          eq(dailySummaries.userId, data.userId!),
          eq(dailySummaries.date, data.date!),
          eq(dailySummaries.category, data.category! as any)
        )
      );
    return existing.id;
  } else {
    const result = await db.insert(dailySummaries).values(data);
    return (result as any).insertId;
  }
}
