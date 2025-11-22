import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Collections table - organizes photos into thematic groups
 */
export const collections = mysqlTable("collections", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),
  coverImageUrl: text("cover_image_url"),
  displayOrder: int("display_order").default(0).notNull(),
  isVisible: int("is_visible").default(1).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type Collection = typeof collections.$inferSelect;
export type InsertCollection = typeof collections.$inferInsert;

/**
 * Images table - stores photo metadata and S3 references
 */
export const images = mysqlTable("images", {
  id: int("id").autoincrement().primaryKey(),
  collectionId: int("collection_id").references(() => collections.id, { onDelete: 'cascade' }),
  title: varchar("title", { length: 255 }),
  description: text("description"),
  imageUrl: text("image_url").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  mediumUrl: text("medium_url"),
  fileKey: varchar("file_key", { length: 500 }).notNull(),
  width: int("width"),
  height: int("height"),
  fileSize: int("file_size"),
  displayOrder: int("display_order").default(0).notNull(),
  isVisible: int("is_visible").default(1).notNull(),
  isFeatured: int("is_featured").default(0).notNull(),
  // EXIF metadata
  showExif: int("show_exif").default(0).notNull(),
  camera: varchar("camera", { length: 255 }),
  lens: varchar("lens", { length: 255 }),
  focalLength: varchar("focal_length", { length: 50 }),
  aperture: varchar("aperture", { length: 50 }),
  shutterSpeed: varchar("shutter_speed", { length: 50 }),
  iso: varchar("iso", { length: 50 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type Image = typeof images.$inferSelect;
export type InsertImage = typeof images.$inferInsert;

/**
 * Site settings table - stores site configuration
 */
export const siteSettings = mysqlTable("site_settings", {
  id: int("id").autoincrement().primaryKey(),
  key: varchar("key", { length: 100 }).notNull().unique(),
  value: text("value"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});export type SiteSettings = typeof siteSettings.$inferSelect;
export type InsertSiteSettings = typeof siteSettings.$inferInsert;

/**
 * Tags para categorização de imagens
 */
export const tags = mysqlTable("tags", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 50 }).notNull().unique(),
  slug: varchar("slug", { length: 50 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Tag = typeof tags.$inferSelect;
export type InsertTag = typeof tags.$inferInsert;

/**
 * Relação many-to-many entre imagens e tags
 */
export const imageTags = mysqlTable("image_tags", {
  imageId: int("imageId").notNull().references(() => images.id, { onDelete: "cascade" }),
  tagId: int("tagId").notNull().references(() => tags.id, { onDelete: "cascade" }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ImageTag = typeof imageTags.$inferSelect;
export type InsertImageTag = typeof imageTags.$inferInsert;

/**
 * Tabela de analytics para tracking de visualizações
 */
export const imageViews = mysqlTable("image_views", {
  id: int("id").autoincrement().primaryKey(),
  imageId: int("imageId").notNull().references(() => images.id, { onDelete: "cascade" }),
  viewedAt: timestamp("viewedAt").defaultNow().notNull(),
  userAgent: text("userAgent"),
  ipHash: varchar("ipHash", { length: 64 }), // Hash do IP para privacidade
});

export type ImageView = typeof imageViews.$inferSelect;
export type InsertImageView = typeof imageViews.$inferInsert;

/**
 * Contact messages table - stores messages from contact form
 */
export const contactMessages = mysqlTable("contact_messages", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  message: text("message").notNull(),
  isRead: int("is_read").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = typeof contactMessages.$inferInsert;

/**
 * Tabela de cache de traduções automáticas
 * Armazena traduções de conteúdo dinâmico (títulos, descrições, biografias)
 */
export const translations = mysqlTable("translations", {
  id: int("id").autoincrement().primaryKey(),
  sourceText: text("source_text").notNull(),
  sourceLanguage: varchar("source_language", { length: 5 }).notNull().default("pt"),
  targetLanguage: varchar("target_language", { length: 5 }).notNull(),
  translatedText: text("translated_text").notNull(),
  contentType: varchar("content_type", { length: 50 }).notNull(),
  contentId: int("content_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Translation = typeof translations.$inferSelect;
export type InsertTranslation = typeof translations.$inferInsert;