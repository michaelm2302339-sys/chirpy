import express from "express";
import {
  createUserController,
  updateEmailAndPassword,
} from "../controllers/users-controller.js";

const usersRouter = express.Router();

usersRouter.post("/", createUserController);
usersRouter.put("/", updateEmailAndPassword);

export { usersRouter };
