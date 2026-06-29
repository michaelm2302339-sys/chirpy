import { Request, Response } from "express";
import { upgradeChirpyRed } from "../../db/queries/users.js";
import { getAPIKey } from "../auth.js";
import { config } from "../../config.js";
import { UserNotAuthenticatedError } from "../errors.js";

type PolkaEventBody = {
  event: string;
  data: {
    userId: string;
  };
};

async function upgradeToChirpyRed(req: Request, res: Response) {
  const { event, data }: PolkaEventBody = req.body;
  if (!event || event !== "user.upgraded") {
    return res.status(204).send();
  }
  const upgradedUser = await upgradeChirpyRed(data.userId);
  if (!upgradedUser) {
    return res.status(404).send();
  }

  const apiKey = getAPIKey(req);
  if (apiKey !== config.api.polkaKey) {
    throw new UserNotAuthenticatedError("invalid api key");
  }

  res.status(204).send();
}

export { upgradeToChirpyRed };
