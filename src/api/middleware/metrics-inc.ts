import { Request, Response, NextFunction } from "express";

import { apiConfig } from "../../config.js";

function middlewareMetricsInc(_: Request, __: Response, next: NextFunction) {
  apiConfig.fileserverHits += 1;
  next();
}

export { middlewareMetricsInc };
