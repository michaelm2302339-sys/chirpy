import { db } from "../index.js";
import { users, refreshTokens } from "../schema.js";
import { eq, and, gt, isNull } from "drizzle-orm";

async function saveRefreshToken(userID: string, token: string) {
  const rows = await db
    .insert(refreshTokens)
    .values({
      userId: userID,
      token: token,
      expiresAt: new Date(Date.now() + 60 * 60 * 24 * 60 * 1000),
      revokedAt: null,
    })
    .returning();

  return rows.length > 0;
}

async function getUserFromRefreshToken(token: string) {
  const [result] = await db
    .select({ user: users })
    .from(users)
    .innerJoin(refreshTokens, eq(users.id, refreshTokens.userId))
    .where(
      and(
        eq(refreshTokens.token, token),
        isNull(refreshTokens.revokedAt),
        gt(refreshTokens.expiresAt, new Date()),
      ),
    )
    .limit(1);

  return result;
}

async function revokeRefreshToken(token: string) {
  await db
    .update(refreshTokens)
    .set({ revokedAt: new Date() })
    .where(eq(refreshTokens.token, token));
}

export { saveRefreshToken, getUserFromRefreshToken, revokeRefreshToken };
