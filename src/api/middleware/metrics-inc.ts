import { Request, Response, NextFunction } from "express";

import { config } from "../../config.js";

function middlewareMetricsInc(_: Request, __: Response, next: NextFunction) {
  config.api.fileServerHits += 1;
  next();
}

export { middlewareMetricsInc };
