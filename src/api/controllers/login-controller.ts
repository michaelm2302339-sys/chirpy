import { Request, Response } from "express";
import { getUserByEmail } from "../../db/queries/users.js";
import { checkPasswordHash } from "../auth.js";
import { BadRequestError, UserNotAuthenticatedError } from "../errors.js";

import type { UserResponse } from "./users-controller.js";

type Parameters = {
  password: string;
  email: string;
};

async function loginController(req: Request, res: Response) {
  const params: Parameters = req.body;
  if (!params.password || !params.email) {
    throw new BadRequestError("Missing email or password field");
  }
  const user = await getUserByEmail(params.email);
  if (!user) {
    throw new UserNotAuthenticatedError("invalid email or password");
  }
  const matching = await checkPasswordHash(
    params.password,
    user.hashedPassword,
  );
  if (!matching) {
    throw new UserNotAuthenticatedError("invalid email or password");
  }

  res
    .status(200)
    .json({
      id: user.id,
      email: user.email,
      updatedAt: user.updatedAt,
      createdAt: user.createdAt,
    } satisfies UserResponse);
}

export { loginController };
