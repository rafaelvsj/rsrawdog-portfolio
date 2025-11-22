import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-test",
    email: "admin@test.com",
    name: "Admin Test",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

function createPublicContext(): TrpcContext {
  return {
    user: undefined,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("collections router", () => {
  it("should allow public access to list visible collections", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const collections = await caller.collections.list();
    expect(Array.isArray(collections)).toBe(true);
  });

  it("should require admin role to list all collections", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.collections.listAll()).rejects.toThrow();
  });

  it("should allow admin to list all collections", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const collections = await caller.collections.listAll();
    expect(Array.isArray(collections)).toBe(true);
  });

  it("should allow admin to create a collection", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const uniqueSlug = `test-collection-${Date.now()}`;
    const result = await caller.collections.create({
      name: "Test Collection",
      slug: uniqueSlug,
      description: "A test collection",
    });

    expect(result).toBeDefined();
  });

  it("should not allow non-admin to create a collection", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.collections.create({
        name: "Test Collection",
        slug: "test-collection",
      })
    ).rejects.toThrow();
  });
});
