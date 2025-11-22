import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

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
      values.role = 'admin';
      updateSet.role = 'admin';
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

// Collections queries
export async function getAllCollections() {
  const db = await getDb();
  if (!db) return [];
  const { collections } = await import("../drizzle/schema");
  return db.select().from(collections).orderBy(collections.displayOrder);
}

export async function getVisibleCollections() {
  const db = await getDb();
  if (!db) return [];
  const { collections } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");
  return db.select().from(collections).where(eq(collections.isVisible, 1)).orderBy(collections.displayOrder);
}

export async function getCollectionBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const { collections } = await import("../drizzle/schema");
  const result = await db.select().from(collections).where(eq(collections.slug, slug)).limit(1);
  return result[0];
}

export async function createCollection(data: { name: string; slug: string; description?: string; coverImageUrl?: string }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { collections } = await import("../drizzle/schema");
  const result = await db.insert(collections).values(data);
  return result;
}

export async function updateCollection(id: number, data: Partial<{ name: string; slug: string; description: string; coverImageUrl: string; displayOrder: number; isVisible: number }>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { collections } = await import("../drizzle/schema");
  await db.update(collections).set(data).where(eq(collections.id, id));
}

export async function deleteCollection(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { collections } = await import("../drizzle/schema");
  await db.delete(collections).where(eq(collections.id, id));
}

// Images queries
export async function getImagesByCollection(collectionId: number) {
  const db = await getDb();
  if (!db) return [];
  const { images } = await import("../drizzle/schema");
  return db.select().from(images).where(eq(images.collectionId, collectionId)).orderBy(images.displayOrder);
}

export async function getFeaturedImages() {
  const db = await getDb();
  if (!db) return [];
  const { images } = await import("../drizzle/schema");
  const { and } = await import("drizzle-orm");
  return db.select().from(images).where(and(eq(images.isFeatured, 1), eq(images.isVisible, 1))).orderBy(images.displayOrder);
}

export async function getAllImages() {
  const db = await getDb();
  if (!db) return [];
  const { images } = await import("../drizzle/schema");
  return db.select().from(images).orderBy(images.createdAt);
}

export async function createImage(data: { 
  collectionId?: number; 
  title?: string; 
  description?: string; 
  imageUrl: string; 
  thumbnailUrl?: string; 
  mediumUrl?: string;
  fileKey: string; 
  width?: number; 
  height?: number; 
  fileSize?: number;
  showExif?: number;
  camera?: string;
  lens?: string;
  focalLength?: string;
  aperture?: string;
  shutterSpeed?: string;
  iso?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { images } = await import("../drizzle/schema");
  const result = await db.insert(images).values(data);
  return result;
}

export async function updateImage(id: number, data: Partial<{ title: string; description: string; collectionId: number; displayOrder: number; isVisible: number; isFeatured: number }>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { images } = await import("../drizzle/schema");
  await db.update(images).set(data).where(eq(images.id, id));
}

export async function deleteImage(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { images } = await import("../drizzle/schema");
  await db.delete(images).where(eq(images.id, id));
}

// Site settings queries
export async function getSetting(key: string) {
  const db = await getDb();
  if (!db) return undefined;
  const { siteSettings } = await import("../drizzle/schema");
  const result = await db.select().from(siteSettings).where(eq(siteSettings.key, key)).limit(1);
  return result[0];
}

export async function getAllSettings() {
  const db = await getDb();
  if (!db) return [];
  const { siteSettings } = await import("../drizzle/schema");
  return db.select().from(siteSettings);
}

export async function upsertSetting(key: string, value: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { siteSettings } = await import("../drizzle/schema");
  await db.insert(siteSettings).values({ key, value }).onDuplicateKeyUpdate({ set: { value } });
}

// Contact messages queries
export async function createContactMessage(data: { name: string; email: string; message: string }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { contactMessages } = await import("../drizzle/schema");
  const result = await db.insert(contactMessages).values(data);
  return result;
}

export async function getAllContactMessages() {
  const db = await getDb();
  if (!db) return [];
  const { contactMessages } = await import("../drizzle/schema");
  const { desc } = await import("drizzle-orm");
  return db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
}

export async function markMessageAsRead(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { contactMessages } = await import("../drizzle/schema");
  await db.update(contactMessages).set({ isRead: 1 }).where(eq(contactMessages.id, id));
}

// Tags
export async function createTag(tag: { name: string; slug: string }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { tags } = await import("../drizzle/schema");
  const result = await db.insert(tags).values(tag);
  return result;
}

export async function getAllTags() {
  const db = await getDb();
  if (!db) return [];
  const { tags } = await import("../drizzle/schema");
  return await db.select().from(tags).orderBy(tags.name);
}

export async function getTagBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const { tags } = await import("../drizzle/schema");
  const result = await db.select().from(tags).where(eq(tags.slug, slug)).limit(1);
  return result[0];
}

export async function deleteTag(tagId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { tags } = await import("../drizzle/schema");
  await db.delete(tags).where(eq(tags.id, tagId));
}

// Image Tags (many-to-many)
export async function addTagToImage(imageId: number, tagId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { imageTags } = await import("../drizzle/schema");
  await db.insert(imageTags).values({ imageId, tagId, createdAt: new Date() });
}

export async function removeTagFromImage(imageId: number, tagId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { imageTags } = await import("../drizzle/schema");
  const { and } = await import("drizzle-orm");
  await db.delete(imageTags).where(
    and(eq(imageTags.imageId, imageId), eq(imageTags.tagId, tagId))
  );
}

export async function getImageTags(imageId: number) {
  const db = await getDb();
  if (!db) return [];
  const { imageTags, tags } = await import("../drizzle/schema");
  const result = await db
    .select({ tag: tags })
    .from(imageTags)
    .innerJoin(tags, eq(imageTags.tagId, tags.id))
    .where(eq(imageTags.imageId, imageId));
  return result.map((r) => r.tag);
}

export async function setImageTags(imageId: number, tagIds: number[]) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { imageTags } = await import("../drizzle/schema");
  
  // Remove existing tags
  await db.delete(imageTags).where(eq(imageTags.imageId, imageId));
  
  // Add new tags
  if (tagIds.length > 0) {
    await db.insert(imageTags).values(tagIds.map(tagId => ({ imageId, tagId, createdAt: new Date() })));
  }
}

// Analytics
export async function trackImageView(view: { imageId: number; userAgent?: string; ipHash?: string }) {
  const db = await getDb();
  if (!db) return;
  const { imageViews } = await import("../drizzle/schema");
  try {
    await db.insert(imageViews).values({ ...view, viewedAt: new Date() });
  } catch (error) {
    console.error("Failed to track image view:", error);
  }
}

export async function getImageViewCount(imageId: number): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  const { imageViews } = await import("../drizzle/schema");
  const { sql } = await import("drizzle-orm");
  const result = await db
    .select({ count: sql<number>`count(*)` })
    .from(imageViews)
    .where(eq(imageViews.imageId, imageId));
  return Number(result[0]?.count) || 0;
}

export async function getMostViewedImages(limit: number = 10) {
  const db = await getDb();
  if (!db) return [];
  const { imageViews } = await import("../drizzle/schema");
  const { sql, desc } = await import("drizzle-orm");
  const result = await db
    .select({
      imageId: imageViews.imageId,
      viewCount: sql<number>`count(*)`
    })
    .from(imageViews)
    .groupBy(imageViews.imageId)
    .orderBy(desc(sql`count(*)`))
    .limit(limit);
  return result;
}

export async function getTotalViews(): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  const { imageViews } = await import("../drizzle/schema");
  const { sql } = await import("drizzle-orm");
  const result = await db
    .select({ count: sql<number>`count(*)` })
    .from(imageViews);
  return Number(result[0]?.count) || 0;
}

export async function getRecentViews(days: number = 30) {
  const db = await getDb();
  if (!db) return [];
  const { imageViews } = await import("../drizzle/schema");
  const { sql, gte } = await import("drizzle-orm");
  
  const daysAgo = new Date();
  daysAgo.setDate(daysAgo.getDate() - days);
  
  const result = await db
    .select({
      date: sql<string>`DATE(${imageViews.viewedAt})`,
      count: sql<number>`count(*)`
    })
    .from(imageViews)
    .where(gte(imageViews.viewedAt, daysAgo))
    .groupBy(sql`DATE(${imageViews.viewedAt})`)
    .orderBy(sql`DATE(${imageViews.viewedAt})`);
  
  return result;
}
