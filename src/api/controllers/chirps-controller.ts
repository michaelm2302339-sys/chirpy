import { Request, Response } from "express";
import {
  BadRequestError,
  NotFoundError,
  UserForbiddenError,
} from "../errors.js";
import {
  createChirp,
  getChirps,
  getChirp,
  deleteChirp,
} from "../../db/queries/chirps.js";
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

async function getChirpsController(req: Request, res: Response) {
  let authorId = "";
  let authorIdQuery = req.query.authorId;
  if (typeof authorIdQuery === "string") {
    authorId = authorIdQuery;
  }

  const chirps = await getChirps(authorId);
  let sortDirection = "asc";
  let sortDirectionParam = req.query.sort;
  if (sortDirectionParam === "desc") {
    sortDirection = "desc";
  }

  chirps.sort((a, b) =>
    sortDirection === "asc"
      ? a.createdAt.getTime() - b.createdAt.getTime()
      : b.createdAt.getTime() - a.createdAt.getTime(),
  );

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

async function deleteChirpController(req: Request, res: Response) {
  const { chirpId } = req.params;
  if (typeof chirpId !== "string") {
    throw new BadRequestError("Inavlid Chirp ID");
  }
  const token = getBearerToken(req);
  const userId = validateJWT(token, config.api.jwtSeceret);
  const chirp = await getChirp(chirpId);
  if (!chirp) {
    throw new NotFoundError(`Chirp with the chirpID of ${chirpId} not found`);
  }
  if (chirp.userId !== userId) {
    throw new UserForbiddenError("You are not allowed to delete that chirp");
  }

  const deleted = await deleteChirp(chirp.id);
  if (!deleted) {
    throw new Error(`Failed to delete chirp with id of ${chirp.id}`);
  }

  res.status(204).send();
}

export {
  createChirpController,
  getChirpsController,
  getChirpController,
  deleteChirpController,
};
