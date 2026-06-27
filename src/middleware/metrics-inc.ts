import { Request, Response, NextFunction } from "express";

import { apiConfig } from "../config.js";

function middlewareMetricsInc(_: Request, __: Response, next: NextFunction) {
  apiConfig.fileserverHits += 1;
  next();
}

function sendMetrics(_: Request, res: Response) {
  res.send(`Hits: ${apiConfig.fileserverHits}`);
}

function resetMetrics(_: Request, res: Response) {
  apiConfig.fileserverHits = 0;
  res.send(
    `Successfully reserted, filerServerHits: ${apiConfig.fileserverHits}`,
  );
}

export { middlewareMetricsInc, sendMetrics, resetMetrics };
