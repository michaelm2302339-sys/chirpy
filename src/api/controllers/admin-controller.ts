import { Request, Response } from "express";
import { config } from "../../config.js";
import { deleteAllUsers } from "../../db/queries/users.js";
import { UserForbiddenError } from "../errors.js";

async function sendMetrics(_: Request, res: Response) {
  res.set("Content-Type", "text/html; charset=utf-8");
  res.send(`
	<html>
		<body>
			<h1>Welcome, Chirpy Admin</h1>
			<p>Chirpy has been visited ${config.api.fileServerHits} times!</p>
		</body>
	</html>
`);
}

async function resetMetrics(_: Request, res: Response) {
  if (config.api.platform !== "dev") {
    console.log(config.api.platform);
    throw new UserForbiddenError("Reset is only allowed in dev environment.");
  }
  config.api.fileServerHits = 0;
  await deleteAllUsers();
  res.send(
    `Successfully reserted, filerServerHits: ${config.api.fileServerHits}`,
  );
}

export { sendMetrics, resetMetrics };
