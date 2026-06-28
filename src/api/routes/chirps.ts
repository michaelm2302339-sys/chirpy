import express from "express";
import {
  createChirpController,
  getChirpsController,
  getChirpController,
} from "../controllers/chirps-controller.js";

const chirpsRouter = express.Router();
chirpsRouter.post("/", createChirpController);
chirpsRouter.get("/", getChirpsController);
chirpsRouter.get("/:chirpId", getChirpController);

export { chirpsRouter };
