import express, { Request, Response } from "express";
import { validateChirp } from "./controllers/chirps-controller.js";

const apiRouter = express.Router();

apiRouter.get("/healthz", (_: Request, res: Response) => {
  res.set("Content-Type", "text/plain; charset=utf-8");
  res.status(200).send("OK");
});

apiRouter.post("/validate_chirp", validateChirp);

export { apiRouter };
