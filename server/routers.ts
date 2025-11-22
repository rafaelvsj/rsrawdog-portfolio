import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  collections: router({
    list: publicProcedure.query(async () => {
      const { getVisibleCollections } = await import("./db");
      return getVisibleCollections();
    }),
    listAll: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== 'admin') throw new Error('Unauthorized');
      const { getAllCollections } = await import("./db");
      return getAllCollections();
    }),
    create: protectedProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const input = val as Record<string, unknown>;
        if (typeof input.name !== 'string') throw new Error('name is required');
        if (typeof input.slug !== 'string') throw new Error('slug is required');
        return { name: input.name, slug: input.slug, description: input.description as string | undefined, coverImageUrl: input.coverImageUrl as string | undefined };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') throw new Error('Unauthorized');
        const { createCollection } = await import("./db");
        return createCollection(input);
      }),
    update: protectedProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const input = val as Record<string, unknown>;
        if (typeof input.id !== 'number') throw new Error('id is required');
        return { id: input.id, data: input.data as Partial<{ name: string; slug: string; description: string; coverImageUrl: string; displayOrder: number; isVisible: number }> };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') throw new Error('Unauthorized');
        const { updateCollection } = await import("./db");
        return updateCollection(input.id, input.data);
      }),
    delete: protectedProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const input = val as Record<string, unknown>;
        if (typeof input.id !== 'number') throw new Error('id is required');
        return { id: input.id };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') throw new Error('Unauthorized');
        const { deleteCollection } = await import("./db");
        return deleteCollection(input.id);
      }),
  }),

  images: router({
    list: publicProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) return { collectionId: undefined };
        const input = val as Record<string, unknown>;
        return { collectionId: input.collectionId as number | undefined };
      })
      .query(async ({ input }) => {
        if (input.collectionId) {
          const { getImagesByCollection } = await import("./db");
          return getImagesByCollection(input.collectionId);
        }
        const { getAllImages } = await import("./db");
        return getAllImages();
      }),
    featured: publicProcedure.query(async () => {
      const { getFeaturedImages } = await import("./db");
      return getFeaturedImages();
    }),
    upload: protectedProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const input = val as Record<string, unknown>;
        if (typeof input.fileData !== 'string') throw new Error('fileData is required');
        if (typeof input.fileName !== 'string') throw new Error('fileName is required');
        return { 
          fileData: input.fileData, 
          fileName: input.fileName, 
          collectionId: input.collectionId as number | undefined, 
          title: input.title as string | undefined, 
          description: input.description as string | undefined,
          showExif: input.showExif as boolean | undefined,
        };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') throw new Error('Unauthorized');
        const { storagePut } = await import("./storage");
        const { processImage } = await import("./imageProcessing");
        
        // Decode base64
        const base64Data = input.fileData.split(',')[1] || input.fileData;
        const buffer = Buffer.from(base64Data, 'base64');
        
        // Process image: extract EXIF and generate multiple versions
        const processed = await processImage(buffer);
        
        // Upload all versions to S3
        const randomSuffix = Math.random().toString(36).substring(7);
        const baseKey = `images/${input.fileName.replace(/\.[^/.]+$/, '')}-${randomSuffix}`;
        
        const [originalResult, mediumResult, thumbnailResult] = await Promise.all([
          storagePut(`${baseKey}-original.jpg`, processed.original, 'image/jpeg'),
          storagePut(`${baseKey}-medium.jpg`, processed.medium, 'image/jpeg'),
          storagePut(`${baseKey}-thumb.jpg`, processed.thumbnail, 'image/jpeg'),
        ]);
        
        // Save to database with EXIF data
        const { createImage } = await import("./db");
        return createImage({
          imageUrl: originalResult.url,
          mediumUrl: mediumResult.url,
          thumbnailUrl: thumbnailResult.url,
          fileKey: `${baseKey}-original.jpg`,
          width: processed.width,
          height: processed.height,
          collectionId: input.collectionId,
          title: input.title,
          description: input.description,
          showExif: input.showExif ? 1 : 0,
          camera: processed.exif?.camera,
          lens: processed.exif?.lens,
          focalLength: processed.exif?.focalLength,
          aperture: processed.exif?.aperture,
          shutterSpeed: processed.exif?.shutterSpeed,
          iso: processed.exif?.iso,
        });
      }),
    update: protectedProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const input = val as Record<string, unknown>;
        if (typeof input.id !== 'number') throw new Error('id is required');
        return { id: input.id, data: input.data as Partial<{ title: string; description: string; collectionId: number; displayOrder: number; isVisible: number; isFeatured: number }> };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') throw new Error('Unauthorized');
        const { updateImage } = await import("./db");
        return updateImage(input.id, input.data);
      }),
    delete: protectedProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const input = val as Record<string, unknown>;
        if (typeof input.id !== 'number') throw new Error('id is required');
        return { id: input.id };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') throw new Error('Unauthorized');
        const { deleteImage } = await import("./db");
        return deleteImage(input.id);
      }),
  }),

  settings: router({
    get: publicProcedure.query(async () => {
      const { getAllSettings } = await import("./db");
      const settings = await getAllSettings();
      return settings.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {} as Record<string, string | null>);
    }),
    update: protectedProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const input = val as Record<string, unknown>;
        if (typeof input.key !== 'string') throw new Error('key is required');
        if (typeof input.value !== 'string') throw new Error('value is required');
        return { key: input.key, value: input.value };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') throw new Error('Unauthorized');
        const { upsertSetting } = await import("./db");
        return upsertSetting(input.key, input.value);
      }),
  }),

  contact: router({
    send: publicProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const input = val as Record<string, unknown>;
        if (typeof input.name !== 'string') throw new Error('name is required');
        if (typeof input.email !== 'string') throw new Error('email is required');
        if (typeof input.message !== 'string') throw new Error('message is required');
        return { name: input.name, email: input.email, message: input.message };
      })
      .mutation(async ({ input }) => {
        const { createContactMessage } = await import("./db");
        await createContactMessage(input);
        
        // Notify owner
        const { notifyOwner } = await import("./_core/notification");
        await notifyOwner({
          title: 'Nova mensagem de contato',
          content: `De: ${input.name} (${input.email})\n\n${input.message}`,
        });
        
        return { success: true };
      }),
    list: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== 'admin') throw new Error('Unauthorized');
      const { getAllContactMessages } = await import("./db");
      return getAllContactMessages();
    }),
    markRead: protectedProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const input = val as Record<string, unknown>;
        if (typeof input.id !== 'number') throw new Error('id is required');
        return { id: input.id };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') throw new Error('Unauthorized');
        const { markMessageAsRead } = await import("./db");
        return markMessageAsRead(input.id);
      }),
  }),

  translate: router({
    text: publicProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const input = val as Record<string, unknown>;
        if (typeof input.text !== 'string') throw new Error('text is required');
        if (typeof input.targetLanguage !== 'string' || !['pt', 'es', 'en'].includes(input.targetLanguage)) {
          throw new Error('targetLanguage must be pt, es, or en');
        }
        const sourceLanguage = typeof input.sourceLanguage === 'string' ? input.sourceLanguage : 'pt';
        const contentType = typeof input.contentType === 'string' ? input.contentType : 'general';
        const contentId = typeof input.contentId === 'number' ? input.contentId : undefined;
        return { text: input.text, targetLanguage: input.targetLanguage as 'pt' | 'es' | 'en', sourceLanguage: sourceLanguage as 'pt' | 'es' | 'en', contentType, contentId };
      })
      .mutation(async ({ input }) => {
        const { translateText } = await import("./translation");
        const translated = await translateText(
          input.text,
          input.targetLanguage,
          input.sourceLanguage,
          input.contentType,
          input.contentId
        );
        return { translatedText: translated };
      }),

    batch: publicProcedure
      .input((val: unknown) => {
        if (typeof val !== 'object' || val === null) throw new Error('Invalid input');
        const input = val as Record<string, unknown>;
        if (!Array.isArray(input.texts)) throw new Error('texts must be an array');
        if (typeof input.targetLanguage !== 'string' || !['pt', 'es', 'en'].includes(input.targetLanguage)) {
          throw new Error('targetLanguage must be pt, es, or en');
        }
        const sourceLanguage = typeof input.sourceLanguage === 'string' ? input.sourceLanguage : 'pt';
        return { texts: input.texts, targetLanguage: input.targetLanguage as 'pt' | 'es' | 'en', sourceLanguage: sourceLanguage as 'pt' | 'es' | 'en' };
      })
      .mutation(async ({ input }) => {
        const { translateBatch } = await import("./translation");
        const translations = await translateBatch(
          input.texts,
          input.targetLanguage,
          input.sourceLanguage
        );
        return { translations };
      }),
  }),

  // Tags
  tags: router({
    list: publicProcedure.query(async () => {
      return await db.getAllTags();
    }),
    create: protectedProcedure
      .input(z.object({ name: z.string(), slug: z.string() }))
      .mutation(async ({ input }) => {
        return await db.createTag(input);
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteTag(input.id);
        return { success: true };
      }),
  }),

  // Analytics
  analytics: router({
    trackView: publicProcedure
      .input(z.object({ imageId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        const userAgent = ctx.req.headers["user-agent"];
        // Simple IP hash for privacy (não armazena IP real)
        const ip = ctx.req.headers["x-forwarded-for"] || ctx.req.socket.remoteAddress;
        const crypto = await import("crypto");
        const ipHash = ip ? crypto.createHash("sha256").update(ip.toString()).digest("hex") : undefined;
        
        await db.trackImageView({
          imageId: input.imageId,
          userAgent,
          ipHash,
        });
        return { success: true };
      }),
    imageViewCount: publicProcedure
      .input(z.object({ imageId: z.number() }))
      .query(async ({ input }) => {
        const count = await db.getImageViewCount(input.imageId);
        return { count };
      }),
    mostViewed: protectedProcedure
      .input(z.object({ limit: z.number().optional() }).optional())
      .query(async ({ input }) => {
        return await db.getMostViewedImages(input?.limit || 10);
      }),
    totalViews: protectedProcedure.query(async () => {
      const total = await db.getTotalViews();
      return { total };
    }),
    recentViews: protectedProcedure
      .input(z.object({ days: z.number().optional() }).optional())
      .query(async ({ input }) => {
        return await db.getRecentViews(input?.days || 30);
      }),
  }),
});

export type AppRouter = typeof appRouter;
