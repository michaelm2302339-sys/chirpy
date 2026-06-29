import express, { Request, Response } from "express";
import { usersRouter } from "./routes/users.js";
import { chirpsRouter } from "./routes/chirps.js";
import { loginController } from "./controllers/login-controller.js";
import {
  handlerRefresh,
  handlerRevoke,
} from "./controllers/refresh-token-controllers.js";
import { upgradeToChirpyRed } from "./controllers/webhooks-controller.js";

const apiRouter = express.Router();

apiRouter.get("/healthz", (_: Request, res: Response) => {
  res.set("Content-Type", "text/plain; charset=utf-8");
  res.status(200).send("OK");
});

apiRouter.use("/users", usersRouter);
apiRouter.use("/chirps", chirpsRouter);
apiRouter.use("/login", loginController);
apiRouter.post("/refresh", handlerRefresh);
apiRouter.post("/revoke", handlerRevoke);
apiRouter.post("/polka/webhooks", upgradeToChirpyRed);

export { apiRouter };
