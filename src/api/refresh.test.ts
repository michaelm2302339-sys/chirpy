import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { makeRefreshToken } from "./auth.js";
import { createUser, deleteAllUsers } from "../db/queries/users.js";
import {
  saveRefreshToken,
  getUserFromRefreshToken,
  revokeRefreshToken,
} from "../db/queries/revoke.js";

describe("Refresh Token Implementation", () => {
  let testUser: { id: string; email: string } | undefined;

  beforeAll(async () => {
    // Clean database before starting
    await deleteAllUsers();

    // Create a test user
    testUser = await createUser({
      email: "token_test_user@example.com",
      hashedPassword: "test_password_hash",
    });
  });

  afterAll(async () => {
    // Clean up database
    await deleteAllUsers();
  });

  it("should generate a 64-character hex token", () => {
    const token = makeRefreshToken();
    expect(token).toBeDefined();
    expect(token).toHaveLength(64);
    // Should be valid hex
    expect(token).match(/^[0-9a-f]{64}$/);
  });

  it("should save, retrieve, and revoke a refresh token successfully", async () => {
    expect(testUser).toBeDefined();
    const userId = testUser!.id;

    const token = makeRefreshToken();

    // 1. Save token
    const saved = await saveRefreshToken(userId, token);
    expect(saved).toBe(true);

    // 2. Retrieve user from token
    const result = await getUserFromRefreshToken(token);
    expect(result).toBeDefined();
    expect(result.user.id).toBe(userId);
    expect(result.user.email).toBe("token_test_user@example.com");

    // 3. Revoke token
    await expect(revokeRefreshToken(token)).resolves.not.toThrow();

    // 4. Retrieving after revocation should return undefined
    const resultAfterRevoke = await getUserFromRefreshToken(token);
    expect(resultAfterRevoke).toBeUndefined();
  });

  it("should be idempotent when revoking a non-existent token", async () => {
    // Revoking an arbitrary or already revoked token should succeed silently and not throw
    const nonExistentToken = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";
    await expect(revokeRefreshToken(nonExistentToken)).resolves.not.toThrow();
  });
});
