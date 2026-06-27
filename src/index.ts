import express, { Request, Response } from "express";

import { middlewareLogResponses } from "./middleware/log-responses.js";
import {
  middlewareMetricsInc,
  sendMetrics,
  resetMetrics,
} from "./middleware/metrics-inc.js";

const app = express();
const PORT = 8080;

app.use("/app", middlewareMetricsInc, express.static("./src/app"));
app.use(middlewareLogResponses);
app.get("/healthz", (_: Request, res: Response) => {
  res.set("Content-Type", "text/plain; charset=utf-8");
  res.status(200).send("OK");
});
app.use("/metrics", sendMetrics);
app.use("/reset", resetMetrics);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
