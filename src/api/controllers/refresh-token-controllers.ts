import { Request, Response } from "express";

import { getBearerToken, makeJWT } from "../auth.js";
import {
  getUserFromRefreshToken,
  revokeRefreshToken,
} from "../../db/queries/revoke.js";
import { UserNotAuthenticatedError } from "../errors.js";
import { config } from "../../config.js";

export async function handlerRefresh(req: Request, res: Response) {
  let refreshToken = getBearerToken(req);

  const result = await getUserFromRefreshToken(refreshToken);
  if (!result) {
    throw new UserNotAuthenticatedError("invalid refresh token");
  }

  const user = result.user;
  const accessToken = makeJWT(user.id, 60, config.api.jwtSeceret);

  type response = {
    token: string;
  };

  res.status(200).json({ token: accessToken } as response);
}

export async function handlerRevoke(req: Request, res: Response) {
  const refreshToken = getBearerToken(req);
  await revokeRefreshToken(refreshToken);
  res.status(204).send();
}
