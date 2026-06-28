import { db } from "../index.js";
import { NewChirp, chirps } from "../schema.js";

async function createChirp(chirp: NewChirp) {
  const [rows] = await db.insert(chirps).values(chirp).returning();
  return rows;
}

export { createChirp };
