import { db } from "../index.js";
import { NewUser, users } from "../schema.js";

async function createUser(user: NewUser) {
  const [result] = await db
    .insert(users)
    .values(user)
    .onConflictDoNothing()
    .returning();
  return result;
}

async function deleteAllUsers() {
  await db.delete(users);
}

export { createUser, deleteAllUsers };
