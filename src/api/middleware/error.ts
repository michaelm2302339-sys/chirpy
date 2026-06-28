import { Request, Response, NextFunction } from "express";

function errorHandler(
  err: Error,
  _: Request,
  res: Response,
  next: NextFunction,
) {
  console.log(err);
  res.status(500).json({ error: "Something went wrong on our end" });
  next();
}

export { errorHandler };
