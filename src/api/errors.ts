class BadRequestError extends Error {
  static code = 400;

  constructor(message: string) {
    super(message);
  }
}

class UserNotAuthenticatedError extends Error {
  static code = 401;

  constructor(message: string) {
    super(message);
  }
}

class UserForbiddenError extends Error {
  static code = 403;

  constructor(message: string) {
    super(message);
  }
}

class NotFoundError extends Error {
  static code = 404;

  constructor(message: string) {
    super(message);
  }
}

export {
  BadRequestError,
  UserNotAuthenticatedError,
  UserForbiddenError,
  NotFoundError,
};
