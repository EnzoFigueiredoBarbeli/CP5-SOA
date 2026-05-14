import express from "express";
import "express-async-errors";
import swaggerUi from "swagger-ui-express";
import router from "./routes";
import { errorHandler } from "./middlewares/errorHandler";
import { swaggerDocument } from "./swagger/openapi";

const app = express();

app.use(express.json());

// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Routes
app.use("/api/v1", router);

// Health check
app.get("/health", (_req, res) => res.json({ status: "ok", timestamp: new Date().toISOString() }));

// Error handler (deve ser o último middleware)
app.use(errorHandler);

export default app;
