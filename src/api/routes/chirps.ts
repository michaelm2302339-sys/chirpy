import express from "express";
import { createChirpController } from "../controllers/chirps-controller.js";

const chirpsRouter = express.Router();
chirpsRouter.post("/", createChirpController);

export { chirpsRouter };
