import express, { Request, Response } from "express";

import { middlewareLogResponses } from "./middleware/log-responses.js";
import { middlewareMetricsInc } from "./middleware/metrics-inc.js";
import { validateChirp } from "./controllers/chirps-controller.js";
import { adminRouter } from "./routes/admin.js";

const app = express();
const PORT = 8080;

app.use(express.json());
app.use("/app", middlewareMetricsInc, express.static("./src/app"));
app.use(middlewareLogResponses);
app.use("/admin", adminRouter);
app.get("/api/healthz", (_: Request, res: Response) => {
  res.set("Content-Type", "text/plain; charset=utf-8");
  res.status(200).send("OK");
});
app.post("/api/validate_chirp", validateChirp);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
