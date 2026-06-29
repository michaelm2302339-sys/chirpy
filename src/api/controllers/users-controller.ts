import { Request, Response } from "express";
import { BadRequestError, NotFoundError } from "../errors.js";
import { createUser, updateUser } from "../../db/queries/users.js";
import { hashPassword, getBearerToken, validateJWT } from "../auth.js";
import { config } from "../../config.js";

import type { NewUser } from "../../db/schema.js";

type UserResponse = Omit<NewUser, "hashedPassword">;

async function createUserController(req: Request, res: Response) {
  type Parameters = {
    email: string;
    password: string;
  };

  const params: Parameters = req.body;
  if (!params.email || !params.password) {
    throw new BadRequestError("Invalid email or password");
  }
  const passwordHash = await hashPassword(params.password);
  const user = await createUser({
    email: params.email,
    hashedPassword: passwordHash,
  } satisfies NewUser);

  if (!user) {
    throw new Error("Could not create user");
  }
  res.status(201).json({
    id: user.id,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    email: user.email,
    isChirpyRed: user.isChirpyRed,
  } satisfies UserResponse);
}

async function updateEmailAndPassword(req: Request, res: Response) {
  const { password, email } = req.body;
  if (!password || !email) {
    throw new BadRequestError("Missing new password or email");
  }

  const accessToken = getBearerToken(req);
  const subject = validateJWT(accessToken, config.api.jwtSeceret);
  const hashedPassword = await hashPassword(password);
  const user = await updateUser(subject, email, hashedPassword);

  res.status(200).json({
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    isChirpyRed: user.isChirpyRed,
  } as UserResponse);
}

export { createUserController, updateEmailAndPassword };
export type { UserResponse };
