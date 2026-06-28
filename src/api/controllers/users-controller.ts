import { Request, Response } from "express";
import { BadRequestError } from "../errors.js";
import { createUser } from "../../db/queries/users.js";
import { hashPassword } from "../auth.js";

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
  } satisfies UserResponse);
}

export { createUserController };
export type { UserResponse };
