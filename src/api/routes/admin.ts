import express, { Request, Response, NextFunction } from "express";
import { sendMetrics, resetMetrics } from "../controllers/admin-controller.js";

const adminRouter = express.Router();

adminRouter.get("/metrics", sendMetrics);
adminRouter.post("/reset", resetMetrics);

export { adminRouter };
