import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema.js";
import { apiConfig } from "../config.js";

const conn = postgres(apiConfig.dbURL);
const db = drizzle(conn, { schema });

export { db };
