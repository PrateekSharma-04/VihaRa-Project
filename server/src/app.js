import cors from "cors";
import express from "express";
import helmet from "helmet";
import pino from "pino";
import { pinoHttp } from "pino-http";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import { rateLimit } from "./middleware/rateLimit.js";
import { routes } from "./routes/index.js";

export const createApp = ({
  clientOrigins = ["http://localhost:5173"],
  logger = pino({ level: "silent" }),
} = {}) => {
  const app = express();
  app.disable("x-powered-by");

  app.use(
    pinoHttp({
      logger,
      // Keep request headers out of the logs
      serializers: {
        req: (req) => ({ method: req.method, url: req.url }),
        res: (res) => ({ statusCode: res.statusCode }),
      },
    })
  );
  app.use(helmet());
  app.use(cors({ origin: clientOrigins }));
  app.use(rateLimit());
  app.use(express.json({ limit: "10kb" }));

  app.use("/api", routes);
  app.use(notFound);
  app.use(errorHandler);

  return app;
};
