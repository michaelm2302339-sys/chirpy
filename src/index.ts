import express from "express";
import postgres from "postgres";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { drizzle } from "drizzle-orm/postgres-js";
import { config } from "./config.js";

import { middlewareLogResponses } from "./api/middleware/log-responses.js";
import { middlewareMetricsInc } from "./api/middleware/metrics-inc.js";
import { errorHandler } from "./api/middleware/error.js";
import { adminRouter } from "./api/routes/admin.js";
import { apiRouter } from "./api/index.js";

const migrationClient = postgres(config.db.url, { max: 1 });
await migrate(drizzle(migrationClient), config.db.migrationConfig);

const app = express();
const PORT = config.api.port;

app.use(express.json());
app.use("/app", middlewareMetricsInc, express.static("./src/app"));
app.use(middlewareLogResponses);
app.use("/admin", adminRouter);
app.use("/api", apiRouter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
