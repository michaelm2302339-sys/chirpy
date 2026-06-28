import express from "express";
import { createUserController } from "../controllers/users-controller.js";

const usersRouter = express.Router();

usersRouter.post("/", createUserController);

export { usersRouter };
