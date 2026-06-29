import { Request, Response } from "express";
import { getUserByEmail } from "../../db/queries/users.js";
import { saveRefreshToken } from "../../db/queries/revoke.js";
import { checkPasswordHash, makeJWT, makeRefreshToken } from "../auth.js";
import { BadRequestError, UserNotAuthenticatedError } from "../errors.js";
import { config } from "../../config.js";

import type { UserResponse } from "./users-controller.js";

type Parameters = {
  password: string;
  email: string;
  expiresInSeconds?: number;
};

type LoginResponse = UserResponse & {
  token: string;
  refreshToken: string;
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

  const accessToken = makeJWT(
    user.id,
    params.expiresInSeconds ?? 60,
    config.api.jwtSeceret,
  );

  const refreshToken = makeRefreshToken();
  await saveRefreshToken(user.id, refreshToken);

  res.status(200).json({
    id: user.id,
    email: user.email,
    updatedAt: user.updatedAt,
    createdAt: user.createdAt,
    token: accessToken,
    refreshToken: refreshToken,
    isChirpyRed: user.isChirpyRed,
  } satisfies LoginResponse);
}

export { loginController };
