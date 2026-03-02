import express from "express";

import { errorMiddleware } from "./middlewares/error.middleware";
import { requestContextMiddleware } from "./middlewares/request-context.middleware";
import { requestLoggerMiddleware } from "./middlewares/request-logger.middleware";
import { routes } from "./routes";

const app = express();

app.use(express.json());
app.use(requestContextMiddleware);
app.use(requestLoggerMiddleware);
app.use(routes);
app.use(errorMiddleware);

export { app };
