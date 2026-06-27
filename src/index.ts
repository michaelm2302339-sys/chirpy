import express, { Request, Response } from "express";

import { middlewareLogResponses } from "./api/middleware/log-responses.js";
import { middlewareMetricsInc } from "./api/middleware/metrics-inc.js";
import { validateChirp } from "./api/controllers/chirps-controller.js";
import { adminRouter } from "./api/routes/admin.js";
import { apiRouter } from "./api/index.js";

const app = express();
const PORT = 8080;

app.use(express.json());
app.use("/app", middlewareMetricsInc, express.static("./src/app"));
app.use(middlewareLogResponses);
app.use("/admin", adminRouter);
app.use("/api", apiRouter);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
