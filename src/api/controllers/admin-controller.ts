import { Request, Response } from "express";
import { apiConfig } from "../../config.js";

async function sendMetrics(_: Request, res: Response) {
  res.set("Content-Type", "text/html; charset=utf-8");
  res.send(`
	<html>
		<body>
			<h1>Welcome, Chirpy Admin</h1>
			<p>Chirpy has been visited ${apiConfig.fileserverHits} times!</p>
		</body>
	</html>
`);
}

async function resetMetrics(_: Request, res: Response) {
  apiConfig.fileserverHits = 0;
  res.send(
    `Successfully reserted, filerServerHits: ${apiConfig.fileserverHits}`,
  );
}

export { sendMetrics, resetMetrics };
