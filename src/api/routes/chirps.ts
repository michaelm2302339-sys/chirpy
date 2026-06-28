import express from "express";
import {
  createChirpController,
  getChirpsControllerr,
} from "../controllers/chirps-controller.js";

const chirpsRouter = express.Router();
chirpsRouter.post("/", createChirpController);
chirpsRouter.get("/", getChirpsControllerr);

export { chirpsRouter };
