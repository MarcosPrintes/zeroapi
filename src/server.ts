import { app } from "./app";
import { env } from "./utils/env";
import { logger } from "./utils/logger";

const port = env.PORT;

app.listen(port, (err: unknown) => {
  if (err) {
    logger.error({ err }, "Error starting server");
    process.exit(1);
  }
  logger.info({ port }, "Server started");
});
