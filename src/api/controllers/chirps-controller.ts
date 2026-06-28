import { Request, Response } from "express";
import { BadRequestError, NotFoundError } from "../errors.js";
import { createChirp, getChirps, getChirp } from "../../db/queries/chirps.js";
import { getBearerToken, validateJWT } from "../auth.js";
import { config } from "../../config.js";

async function createChirpController(req: Request, res: Response) {
  type Parameters = {
    body: string;
  };

  const params: Parameters = req.body;
  const maxChirpLength = 140;
  if (!params.body) {
    throw new BadRequestError("JSON object missing body");
  }

  if (params.body.length > maxChirpLength) {
    throw new BadRequestError("Chirp is too long. Max length is 140");
  }

  const token = getBearerToken(req);
  const userId = validateJWT(token, config.api.jwtSeceret);

  const badWords = ["kerfuffle", "sharbert", "fornax"];
  const cleaned = getCleanedBody(params.body, badWords);
  const chirp = await createChirp({ body: cleaned, userId: userId });
  res.status(201).json(chirp);
}

async function getChirpsController(_: Request, res: Response) {
  const chirps = await getChirps();
  res.status(200).json(chirps);
}

async function getChirpController(req: Request, res: Response) {
  const { chirpId } = req.params;
  if (!chirpId || typeof chirpId !== "string") {
    throw new BadRequestError("Invalid chirpId");
  }

  const chirp = await getChirp(chirpId);
  if (!chirp) {
    throw new NotFoundError(`chirp with chirpId: ${chirpId} not found`);
  }

  res.status(200).json(chirp);
}

function getCleanedBody(body: string, badWords: string[]) {
  const words = body.split(" ");

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const loweredWord = word.toLowerCase();
    if (badWords.includes(loweredWord)) {
      words[i] = "****";
    }
  }

  const cleaned = words.join(" ");
  return cleaned;
}

export { createChirpController, getChirpsController, getChirpController };
