import { db } from "../index.js";
import { NewChirp, chirps } from "../schema.js";
import { eq, asc } from "drizzle-orm";

async function createChirp(chirp: NewChirp) {
  const [rows] = await db.insert(chirps).values(chirp).returning();
  return rows;
}

async function getChirps(authorId?: string) {
  return db
    .select()
    .from(chirps)
    .where(authorId ? eq(chirps.userId, authorId) : undefined)
    .orderBy(asc(chirps.createdAt));
}

async function getChirp(id: string) {
  const [result] = await db.select().from(chirps).where(eq(chirps.id, id));
  return result;
}

async function deleteChirp(id: string) {
  const result = await db.delete(chirps).where(eq(chirps.id, id)).returning();
  return result.length > 0;
}

export { createChirp, getChirps, getChirp, deleteChirp };
