import argon2 from "argon2";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import { randomBytes } from "node:crypto";

import { Request } from "express";
import { BadRequestError } from "./errors.js";
import { UserNotAuthenticatedError } from "./errors.js";

type PayLoad = Pick<JwtPayload, "iss" | "sub" | "iat" | "exp">;

async function hashPassword(password: string): Promise<string> {
  const hash = await argon2.hash(password);
  return hash;
}

async function checkPasswordHash(
  password: string,
  hash: string,
): Promise<boolean> {
  try {
    const isPassword = await argon2.verify(hash, password);
    return isPassword;
  } catch {
    return false;
  }
}

function makeJWT(userID: string, expiresIn: number, secret: string) {
  const issuedAt = Math.floor(Date.now() / 1000);
  const expiresAt = issuedAt + expiresIn;
  const token = jwt.sign(
    {
      iss: "chirpy",
      sub: userID,
      iat: issuedAt,
      exp: expiresAt,
    } satisfies PayLoad,
    secret,
    { algorithm: "HS256" },
  );

  return token;
}

function validateJWT(token: string, secret: string): string {
  let decoded: PayLoad;
  try {
    decoded = jwt.verify(token, secret) as JwtPayload;
  } catch (error) {
    throw new UserNotAuthenticatedError("invalid token");
  }

  if (decoded.iss !== "chirpy") {
    throw new UserNotAuthenticatedError("invalid issuer");
  }

  if (!decoded.sub) {
    throw new UserNotAuthenticatedError("No user ID in token");
  }

  return decoded.sub;
}

function getBearerToken(req: Request) {
  const authHeader = req.get("Authorization");
  if (!authHeader) {
    throw new UserNotAuthenticatedError("Malformed authorization header");
  }

  return extractBearerToken(authHeader);
}

function extractBearerToken(header: string) {
  const splitAuth = header.split(" ");
  if (splitAuth.length < 2 || splitAuth[0] !== "Bearer") {
    throw new BadRequestError("Malformed authorization header");
  }
  return splitAuth[1];
}

function makeRefreshToken() {
  const token = randomBytes(32).toString("hex");
  return token;
}

function getAPIKey(req: Request) {
  const authHeader = req.get("Authorization");
  if (!authHeader) {
    throw new UserNotAuthenticatedError("Malformed authorization header");
  }
  const splitAuth = authHeader.split(" ");
  if (splitAuth.length < 2 || splitAuth[0] !== "ApiKey") {
    throw new BadRequestError("Malformed authorization header");
  }

  return splitAuth[1];
}

export {
  hashPassword,
  checkPasswordHash,
  makeJWT,
  validateJWT,
  getBearerToken,
  extractBearerToken,
  makeRefreshToken,
  getAPIKey,
};
