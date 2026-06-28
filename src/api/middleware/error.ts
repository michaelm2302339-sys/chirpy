import { Request, Response, NextFunction } from "express";
import {
  BadRequestError,
  UserNotAuthenticatedError,
  UserForbiddenError,
  NotFoundError,
} from "../errors.js";

function errorHandler(err: Error, _: Request, res: Response, __: NextFunction) {
  let statusCode = 500;
  let message = "Something went wrong on our ends";

  if (err instanceof BadRequestError) {
    statusCode = BadRequestError.code;
    message = err.message;
  } else if (err instanceof UserNotAuthenticatedError) {
    statusCode = UserNotAuthenticatedError.code;
    message = err.message;
  } else if (err instanceof UserForbiddenError) {
    statusCode = UserForbiddenError.code;
    message = err.message;
  } else if (err instanceof NotFoundError) {
    statusCode = NotFoundError.code;
    message = err.message;
  }

  if (statusCode >= 500) {
    console.log(err.message);
  }

  res.status(statusCode).json({ error: message });
}

export { errorHandler };
