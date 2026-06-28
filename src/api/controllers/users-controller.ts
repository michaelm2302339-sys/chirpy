import { Request, Response } from "express";
import { BadRequestError } from "../errors.js";
import { createUser } from "../../db/queries/users.js";

async function createUserController(req: Request, res: Response) {
  type Parameters = {
    email: string;
  };

  const params: Parameters = req.body;
  if (!params.email) {
    throw new BadRequestError("missing 'email' field");
  }
  const user = await createUser({ email: params.email });
  res.status(201).json(user);
}

export { createUserController };
