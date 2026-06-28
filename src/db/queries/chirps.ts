import { db } from "../index.js";
import { NewChirp, chirps } from "../schema.js";

async function createChirp(chirp: NewChirp) {
  const [rows] = await db.insert(chirps).values(chirp).returning();
  return rows;
}

async function getChirps() {
  return await db.select().from(chirps).orderBy(chirps.createdAt);
}

export { createChirp, getChirps };
